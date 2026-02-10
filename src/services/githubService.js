const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || 'ARYA-5012';
const GITHUB_API = 'https://api.github.com';
const CACHE_DURATION = 1000 * 60 * 30; // 30 minutes

let cache = { repos: null, timestamp: null };

function getHeaders() {
    const token = import.meta.env.VITE_GITHUB_TOKEN;
    const headers = { Accept: 'application/vnd.github.v3+json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    return headers;
}

/**
 * Fetch all public repos for the user (cached for 30 min)
 */
async function fetchAllRepos() {
    // Return cache if fresh
    if (cache.repos && cache.timestamp && Date.now() - cache.timestamp < CACHE_DURATION) {
        return cache.repos;
    }

    const response = await fetch(
        `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?sort=updated&direction=desc&per_page=100`,
        { headers: getHeaders() }
    );

    if (!response.ok) {
        // Return stale cache on error, or throw
        if (cache.repos) return cache.repos;
        throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    const repos = await response.json();
    cache.repos = repos;
    cache.timestamp = Date.now();
    return repos;
}

/**
 * Map a GitHub API repo object into the same shape the existing
 * ProjectCard / ProjectModal components expect.
 */
function mapRepoToItem(repo) {
    // Detect tech stack from language + topics
    const techStack = [];
    if (repo.language) techStack.push(repo.language);
    if (repo.topics) {
        repo.topics
            .filter((t) => t !== repo.language?.toLowerCase())
            .slice(0, 5)
            .forEach((t) => techStack.push(t.charAt(0).toUpperCase() + t.slice(1)));
    }

    return {
        id: `gh-${repo.id}`,
        type: 'project',
        title: repo.name
            .replace(/-/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase()),
        company: null,
        location: null,
        duration: null,
        image: null, // will use the gradient fallback in ProjectCard
        techStack: techStack.length ? techStack : ['GitHub'],
        description: repo.description || 'No description available.',
        highlights: [
            repo.stargazers_count > 0 ? `⭐ ${repo.stargazers_count} stars` : null,
            repo.forks_count > 0 ? `🔀 ${repo.forks_count} forks` : null,
            repo.language ? `💻 Built with ${repo.language}` : null,
            `📅 Updated ${new Date(repo.updated_at).toLocaleDateString()}`,
        ].filter(Boolean),
        github: repo.html_url,
        demo: repo.homepage || null,
        // Extra fields for the dynamic cards
        _stars: repo.stargazers_count,
        _forks: repo.forks_count,
        _language: repo.language,
        _updatedAt: repo.updated_at,
        _topics: repo.topics || [],
    };
}

/**
 * Get the N most recently updated repos (non-fork).
 */
export async function getLatestRepos(count = 3) {
    const repos = await fetchAllRepos();
    return repos
        .filter((r) => !r.fork)
        .slice(0, count)
        .map(mapRepoToItem);
}

/**
 * Get specific repos by name (in the provided order).
 * Names are matched case-insensitively.
 */
export async function getCuratedRepos(repoNames) {
    const repos = await fetchAllRepos();
    const map = {};
    repos.forEach((r) => {
        map[r.name.toLowerCase()] = r;
    });

    return repoNames
        .map((name) => map[name.toLowerCase()])
        .filter(Boolean)
        .map(mapRepoToItem);
}

/**
 * Get top repos sorted by stars (fallback for Top 10 if curated list is short).
 */
export async function getTopByStars(count = 10) {
    const repos = await fetchAllRepos();
    return repos
        .filter((r) => !r.fork)
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, count)
        .map(mapRepoToItem);
}
