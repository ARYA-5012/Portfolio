import { motion } from 'framer-motion';
import { Star, GitFork } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const LANGUAGE_COLORS = {
    Python: '#3572A5',
    JavaScript: '#f1e05a',
    TypeScript: '#2b7489',
    Java: '#b07219',
    'C++': '#f34b7d',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Go: '#00ADD8',
    Rust: '#dea584',
    Jupyter: '#DA5B0B',
    'Jupyter Notebook': '#DA5B0B',
};

const GRADIENT_POOL = [
    '#1a237e, #4a148c',
    '#004d40, #006064',
    '#b71c1c, #880e4f',
    '#1b5e20, #33691e',
    '#e65100, #bf360c',
    '#4a148c, #311b92',
    '#0277bd, #01579b',
    '#6a1b9a, #4527a0',
    '#c62828, #b71c1c',
    '#00838f, #006064',
];

export default function GitHubCard({ item, index, onClick, badge, isTop10 }) {
    const gradient = GRADIENT_POOL[index % GRADIENT_POOL.length];
    const langColor = LANGUAGE_COLORS[item._language] || '#808080';
    const updatedAgo = item._updatedAt
        ? formatDistanceToNow(new Date(item._updatedAt), { addSuffix: true })
        : null;

    return (
        <motion.div
            className={`flex-shrink-0 cursor-pointer group ${isTop10 ? 'w-[240px] md:w-[280px]' : 'w-[280px] md:w-[320px]'
                }`}
            onClick={() => onClick(item)}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2 }}
        >
            <div className="relative overflow-hidden rounded-md card-hover">
                {/* Image / Gradient Fallback */}
                <div className="aspect-video bg-[#232323] overflow-hidden relative">
                    <div
                        className="w-full h-full flex items-center justify-center"
                        style={{
                            background: `linear-gradient(135deg, ${gradient})`,
                        }}
                    >
                        <span className="text-5xl font-bold text-white/20 font-display select-none">
                            {item.title.charAt(0)}
                        </span>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-3">
                            <p className="text-white/80 text-xs line-clamp-2">{item.description}</p>

                            {/* Stats row */}
                            <div className="flex items-center gap-3 mt-2">
                                {item._stars > 0 && (
                                    <span className="flex items-center gap-1 text-yellow-400 text-xs">
                                        <Star size={12} /> {item._stars}
                                    </span>
                                )}
                                {item._forks > 0 && (
                                    <span className="flex items-center gap-1 text-[#b3b3b3] text-xs">
                                        <GitFork size={12} /> {item._forks}
                                    </span>
                                )}
                                {updatedAgo && (
                                    <span className="text-[#808080] text-[10px] ml-auto">{updatedAgo}</span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Badges */}
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                    {/* Type badge */}
                    <span className="bg-[#E50914] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        {badge || 'GITHUB'}
                    </span>
                    {/* Language dot */}
                    {item._language && (
                        <span
                            className="flex items-center gap-1 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded backdrop-blur-sm"
                        >
                            <span
                                className="w-2 h-2 rounded-full inline-block"
                                style={{ backgroundColor: langColor }}
                            />
                            {item._language}
                        </span>
                    )}
                </div>
            </div>

            {/* Title below card */}
            <div className="mt-2">
                <h3 className="text-white text-sm font-medium line-clamp-1">{item.title}</h3>
                <div className="flex flex-wrap gap-1 mt-1">
                    {item.techStack?.slice(0, 3).map((tech, i) => (
                        <span key={i} className="skill-badge text-[10px]">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
