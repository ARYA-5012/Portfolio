import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Calendar, MapPin, Briefcase } from 'lucide-react';

export default function ProjectModal({ item, isOpen, onClose }) {
    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Handle escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    if (!item) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] modal-overlay flex items-start justify-center overflow-y-auto py-10 px-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 50 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-4xl bg-[#181818] rounded-lg overflow-hidden shadow-2xl my-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#181818] rounded-full flex items-center justify-center hover:bg-[#232323] transition-colors"
                            aria-label="Close modal"
                        >
                            <X size={24} className="text-white" />
                        </button>

                        {/* Header Image */}
                        <div className="relative aspect-video bg-[#232323]">
                            {item.image ? (
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                    }}
                                />
                            ) : null}
                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />

                            {/* Title overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="bg-[#E50914] text-white text-xs font-bold px-2 py-1 rounded">
                                        {item.type === 'internship' ? 'EXPERIENCE' : 'PROJECT'}
                                    </span>
                                    {item.company && (
                                        <span className="text-[#46d369] font-semibold text-sm">
                                            {item.company}
                                        </span>
                                    )}
                                </div>
                                <h2 className="text-2xl md:text-3xl font-bold text-white font-display">
                                    {item.title}
                                </h2>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            {/* Meta info */}
                            <div className="flex flex-wrap gap-4 mb-6 text-sm text-[#b3b3b3]">
                                {item.duration && (
                                    <div className="flex items-center gap-1">
                                        <Calendar size={16} />
                                        <span>{item.duration}</span>
                                    </div>
                                )}
                                {item.location && (
                                    <div className="flex items-center gap-1">
                                        <MapPin size={16} />
                                        <span>{item.location}</span>
                                    </div>
                                )}
                                {item.company && (
                                    <div className="flex items-center gap-1">
                                        <Briefcase size={16} />
                                        <span>{item.company}</span>
                                    </div>
                                )}
                            </div>

                            {/* Description */}
                            <p className="text-[#e5e5e5] text-base leading-relaxed mb-6">
                                {item.description}
                            </p>

                            {/* Tech Stack */}
                            {item.techStack && (
                                <div className="mb-6">
                                    <h3 className="text-white font-semibold mb-3">Tech Stack</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {item.techStack.map((tech, i) => (
                                            <span key={i} className="skill-badge">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Highlights */}
                            {item.highlights && (
                                <div className="mb-6">
                                    <h3 className="text-white font-semibold mb-3">Key Achievements</h3>
                                    <ul className="space-y-2">
                                        {item.highlights.map((highlight, i) => (
                                            <li key={i} className="flex items-start gap-2 text-[#b3b3b3] text-sm">
                                                <span className="text-[#E50914] mt-1">•</span>
                                                <span>{highlight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-800">
                                {item.github && (
                                    <a
                                        href={item.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-secondary flex items-center gap-2"
                                    >
                                        <Github size={18} />
                                        View Code
                                    </a>
                                )}
                                {item.demo && (
                                    <a
                                        href={item.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary flex items-center gap-2"
                                    >
                                        <ExternalLink size={18} />
                                        Live Demo
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
