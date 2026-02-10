import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertTriangle } from 'lucide-react';
import { getLatestRepos } from '../services/githubService';
import { DISPLAY_CONFIG } from '../config/topProjects';
import GitHubCard from './GitHubCard';

export default function YourNextWatch({ onCardClick }) {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const config = DISPLAY_CONFIG.nextWatch;

    useEffect(() => {
        let cancelled = false;

        async function load() {
            try {
                setLoading(true);
                setError(null);
                const data = await getLatestRepos(config.count);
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

    // Don't render anything until we know what to show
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
                        <Clock size={22} className="text-[#E50914]" />
                        <h2 className="text-xl md:text-2xl font-bold text-white font-display">
                            {config.title}
                        </h2>
                        <span className="ml-2 bg-[#E50914] text-white text-[10px] font-bold px-2 py-0.5 rounded animate-pulse">
                            LIVE
                        </span>
                    </div>
                    <p className="text-[#808080] text-sm mt-1">{config.subtitle}</p>
                </motion.div>

                {/* Loading Skeletons */}
                {loading && (
                    <div className="flex gap-3 overflow-hidden">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex-shrink-0 w-[280px] md:w-[320px]">
                                <div className="aspect-video bg-[#232323] rounded-md skeleton-shimmer" />
                                <div className="mt-3 h-4 bg-[#232323] rounded w-3/4 skeleton-shimmer" />
                                <div className="mt-2 h-3 bg-[#232323] rounded w-1/2 skeleton-shimmer" />
                            </div>
                        ))}
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 bg-[#2f1f1f] border border-[#E50914]/30 rounded-lg p-4"
                    >
                        <AlertTriangle size={20} className="text-[#E50914] flex-shrink-0" />
                        <div>
                            <p className="text-white text-sm font-medium">Couldn't load latest projects</p>
                            <p className="text-[#808080] text-xs mt-1">
                                Please check your GitHub API token. Error: {error}
                            </p>
                        </div>
                    </motion.div>
                )}

                {/* Repo Cards */}
                {!loading && !error && repos.length > 0 && (
                    <div className="flex gap-3 overflow-x-auto hide-scrollbar py-4">
                        {repos.map((repo, index) => (
                            <motion.div
                                key={repo.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.3 }}
                            >
                                <GitHubCard
                                    item={repo}
                                    index={index}
                                    onClick={onCardClick}
                                    badge="NEW"
                                />
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
