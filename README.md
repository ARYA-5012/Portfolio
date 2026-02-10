<div align="center">

# 🎬 Netflix-Style Developer Portfolio

### A cinematic portfolio experience — built with React, Tailwind CSS & the GitHub API

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)](https://arya-portfolio.vercel.app)

[**🌐 Live Demo**](https://arya-portfolio.vercel.app) · [**📋 Features**](#-features) · [**🚀 Quick Start**](#-quick-start) · [**📂 Project Structure**](#-project-structure)

</div>

---

## 📸 Preview

> A Netflix-inspired dark-themed portfolio that dynamically showcases your GitHub projects, professional experience, publications, and technical skills — all in horizontal-scroll rows with modal detail views.

---

## ✨ Features

### 🎯 Core Experience
- **Netflix-Inspired UI** — Dark theme, horizontal scroll rows, card hover effects, and a cinematic hero section
- **Smooth Animations** — Powered by Framer Motion with entrance animations, hover effects, and spring-based modal transitions
- **Fully Responsive** — Pixel-perfect on mobile, tablet, and desktop
- **Keyboard Accessible** — Escape key closes modals, proper ARIA labels throughout

### 🔗 Live GitHub Integration
- **"Your Next Watch"** — Automatically fetches your 3 most recently updated repos from GitHub with a pulsing `LIVE` badge
- **"Top 10 Projects"** — Curated list of your best repos with Netflix-style giant ranking numbers (#1–#10)
- **Smart Caching** — 30-minute in-memory cache to minimize API calls
- **Graceful Fallbacks** — Skeleton loaders while fetching, styled error banners on failure

### 🎨 Design Details
- **Gradient Card Backgrounds** — Unique color gradients per project category
- **Language Badges** — GitHub language detection with official color dots (Python, JavaScript, etc.)
- **Skeleton Shimmer** — Elegant loading states with CSS shimmer animations
- **Netflix Red Accents** — `#E50914` accent color used consistently across badges, buttons, and highlights
- **Custom Scrollbar** — Hidden scrollbars with arrow navigation on hover

### 📄 Content Sections
| Section | Description |
|---------|-------------|
| **Hero** | Animated intro with name, tagline, resume link, and quick stats |
| **Your Next Watch** | Live-fetched latest GitHub repos |
| **Top 10 Projects** | Curated showcase with ranking numbers |
| **Trending Now** | Professional internship experiences |
| **Critically Acclaimed** | Featured projects with business impact metrics |
| **Arya Originals** | Published research papers |
| **Top Picks for You** | Technical skills grouped by domain |
| **Footer** | Contact info, social links, education |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 19](https://react.dev) | UI framework with hooks |
| [Vite 7](https://vite.dev) | Lightning-fast dev server & bundler |
| [Tailwind CSS 4](https://tailwindcss.com) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Declarative animations |
| [Lucide React](https://lucide.dev) | Beautiful, consistent icons |
| [date-fns](https://date-fns.org) | Lightweight date formatting |
| [GitHub REST API](https://docs.github.com/en/rest) | Dynamic repo data |

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org) v18+ and npm

### 1. Clone the repository

```bash
git clone https://github.com/ARYA-5012/arya-portfolio.git
cd arya-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Open `.env` and add your GitHub Personal Access Token:

```env
VITE_GITHUB_TOKEN=your_github_personal_access_token_here
VITE_GITHUB_USERNAME=ARYA-5012
```

> **How to get a token:**
> 1. Go to [GitHub Settings → Tokens](https://github.com/settings/tokens?type=beta)
> 2. Click **"Generate new token"** → Fine-grained token
> 3. Set **Repository access** to "Public Repositories (read-only)"
> 4. Click **Generate token** and paste it into `.env`
>
> **Without a token?** The app still works! It uses the unauthenticated GitHub API (limited to 60 requests/hour instead of 5,000/hour).

### 4. Start the development server

```bash
npm run dev
```

The app will be running at **http://localhost:5173/**

### 5. Build for production

```bash
npm run build
npm run preview   # Preview the production build locally
```

---

## 📂 Project Structure

```
arya-portfolio/
├── public/
│   └── images/                    # Project & skill thumbnails
│       ├── projects/              # Project card images (WebP)
│       └── skills/                # Skill card images (WebP)
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Fixed navigation with smooth scroll
│   │   ├── Hero.jsx               # Cinematic hero section with stats
│   │   ├── ContentRow.jsx         # Reusable horizontal scroll row
│   │   ├── ProjectCard.jsx        # Static content card (portfolio.json)
│   │   ├── ProjectModal.jsx       # Detail modal with spring animations
│   │   ├── GitHubCard.jsx         # Dynamic card for GitHub repos
│   │   ├── YourNextWatch.jsx      # Latest repos section (LIVE badge)
│   │   ├── Top10Projects.jsx      # Curated repos with rank numbers
│   │   └── Footer.jsx             # Contact, education, social links
│   │
│   ├── config/
│   │   └── topProjects.js         # Curated Top 10 repo list & display config
│   │
│   ├── data/
│   │   └── portfolio.json         # All static portfolio content
│   │
│   ├── hooks/
│   │   └── useScrollPosition.js   # Scroll tracker for navbar styling
│   │
│   ├── services/
│   │   └── githubService.js       # GitHub API client with caching
│   │
│   ├── App.jsx                    # Root component & layout
│   ├── index.css                  # Global styles & custom CSS
│   └── main.jsx                   # React entry point
│
├── .env.example                   # Environment variable template
├── .gitignore                     # Git ignore rules (includes .env)
├── index.html                     # HTML entry with SEO meta tags
├── package.json                   # Dependencies & scripts
├── postcss.config.js              # PostCSS configuration
├── tailwind.config.js             # Tailwind theme (Netflix colors, fonts)
└── vite.config.js                 # Vite configuration
```

---

## ⚙️ Configuration

### Customize the Top 10 Projects

Edit `src/config/topProjects.js` to change which repos appear in the Top 10:

```js
export const TOP_10_REPOS = [
  'Predictive-Customer-Segmentation',
  'Financial-Fraud-Detection-Using-Time-Series-Data',
  'Social-Media-Trend-Analysis-',
  // ... add your repo names (case-insensitive)
];
```

### Customize Portfolio Content

All static content is driven by `src/data/portfolio.json`:

- **Personal info** — Name, title, tagline, contact, education
- **Categories** — Each section with its items (internships, projects, skills)
- **Items** — Individual cards with title, description, tech stack, highlights, links

### Customize Theme

The Netflix color palette is defined in `tailwind.config.js`:

```js
colors: {
  netflix: {
    black: '#141414',     // Main background
    dark: '#1a1a1a',      // Card backgrounds
    card: '#232323',      // Elevated surfaces
    text: '#e5e5e5',      // Primary text
    muted: '#b3b3b3',     // Secondary text
    red: '#E50914',       // Accent color
  }
}
```

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com/new)
3. Add environment variables in Vercel dashboard:
   - `VITE_GITHUB_TOKEN` → your GitHub PAT
   - `VITE_GITHUB_USERNAME` → your GitHub username
4. Deploy!

> **Note:** Vercel will automatically detect Vite and configure the build settings.

### Netlify

```bash
npm run build
# Deploy the `dist/` folder
```

Set the same environment variables in Netlify's dashboard under **Site settings → Environment variables**.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at `localhost:5173` |
| `npm run build` | Create optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint for code quality checks |

---

## 🔒 Security

- **GitHub PAT is never committed** — stored in `.env` (gitignored) and only used server-side via `import.meta.env`
- `.env.example` contains only placeholder values
- The PAT only needs read-only access to public repositories
- Without a token, the app gracefully falls back to unauthenticated API access

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🤝 Acknowledgments

- UI inspired by [Netflix](https://netflix.com)
- Icons by [Lucide](https://lucide.dev)
- Fonts: [Inter](https://rsms.me/inter/) & [Outfit](https://fonts.google.com/specimen/Outfit) via Google Fonts
- Animations by [Framer Motion](https://www.framer.com/motion/)

---

<div align="center">

**Built with ❤️ by [Arya Yadav](https://arya-portfolio.vercel.app)**

</div>
