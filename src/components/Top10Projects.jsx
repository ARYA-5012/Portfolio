import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { getCuratedRepos, getTopByStars } from '../services/githubService';
import { TOP_10_REPOS, DISPLAY_CONFIG } from '../config/topProjects';
import GitHubCard from './GitHubCard';

export default function Top10Projects({ onCardClick }) {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const scrollRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);
    const config = DISPLAY_CONFIG.top10;

    useEffect(() => {
        let cancelled = false;

        async function load() {
            try {
                setLoading(true);
                setError(null);

                // Try curated list first
                let data = await getCuratedRepos(TOP_10_REPOS);

                // If curated list is too short, fill with top-starred repos
                if (data.length < 5) {
                    const topStarred = await getTopByStars(10);
                    const existingIds = new Set(data.map((r) => r.id));
                    const extra = topStarred.filter((r) => !existingIds.has(r.id));
                    data = [...data, ...extra].slice(0, 10);
                }

                if (!cancelled) setRepos(data);
            } catch (err) {
                if (!cancelled) setError(err.message);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        load();
        return () => { cancelled = true; };
    }, []);

    const handleScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    const scroll = (direction) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -340 : 340,
                behavior: 'smooth',
            });
        }
    };

    if (!loading && !error && repos.length === 0) return null;

    return (
        <section className="py-6 md:py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-4"
                >
                    <div className="flex items-center gap-2">
                        <TrendingUp size={22} className="text-[#E50914]" />
                        <h2 className="text-xl md:text-2xl font-bold text-white font-display">
                            {config.title}
                        </h2>
                    </div>
                    <p className="text-[#808080] text-sm mt-1">{config.subtitle}</p>
                </motion.div>
            </div>

            {/* Loading Skeletons */}
            {loading && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex gap-3 overflow-hidden">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex-shrink-0 w-[280px] md:w-[320px]">
                                <div className="aspect-video bg-[#232323] rounded-md skeleton-shimmer" />
                                <div className="mt-3 h-4 bg-[#232323] rounded w-3/4 skeleton-shimmer" />
                                <div className="mt-2 h-3 bg-[#232323] rounded w-1/2 skeleton-shimmer" />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Error State */}
            {error && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 bg-[#2f1f1f] border border-[#E50914]/30 rounded-lg p-4"
                    >
                        <AlertTriangle size={20} className="text-[#E50914] flex-shrink-0" />
                        <div>
                            <p className="text-white text-sm font-medium">Couldn't load Top 10 projects</p>
                            <p className="text-[#808080] text-xs mt-1">
                                Please check your GitHub API token. Error: {error}
                            </p>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Scrollable Row with Rankings */}
            {!loading && !error && repos.length > 0 && (
                <div className="relative row-container group">
                    {/* Left Arrow */}
                    {showLeftArrow && (
                        <button
                            onClick={() => scroll('left')}
                            className="row-arrow row-arrow-left"
                            aria-label="Scroll left"
                        >
                            <ChevronLeft size={40} className="text-white" />
                        </button>
                    )}

                    {/* Right Arrow */}
                    {showRightArrow && (
                        <button
                            onClick={() => scroll('right')}
                            className="row-arrow row-arrow-right"
                            aria-label="Scroll right"
                        >
                            <ChevronRight size={40} className="text-white" />
                        </button>
                    )}

                    <div
                        ref={scrollRef}
                        onScroll={handleScroll}
                        className="flex gap-1 md:gap-2 overflow-x-auto hide-scrollbar px-4 sm:px-6 lg:px-8 py-4"
                        style={{ scrollSnapType: 'x mandatory' }}
                    >
                        {/* Left spacer */}
                        <div className="flex-shrink-0 w-[calc((100vw-1280px)/2)] hidden lg:block" />

                        {repos.map((repo, index) => (
                            <div
                                key={repo.id}
                                className="flex-shrink-0 flex items-end"
                                style={{ scrollSnapAlign: 'start' }}
                            >
                                {/* Giant Rank Number */}
                                <div className="top10-rank-number select-none" aria-hidden="true">
                                    {index + 1}
                                </div>

                                {/* Card */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05, duration: 0.3 }}
                                >
                                    <GitHubCard
                                        item={repo}
                                        index={index}
                                        onClick={onCardClick}
                                        isTop10
                                    />
                                </motion.div>
                            </div>
                        ))}

                        {/* Right spacer */}
                        <div className="flex-shrink-0 w-4" />
                    </div>
                </div>
            )}
        </section>
    );
}
