import { motion } from 'framer-motion';

export default function ProjectCard({ item, onClick, index }) {
    const isSkill = item.type === 'skill';

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className="flex-shrink-0 w-[280px] md:w-[320px] cursor-pointer group"
            onClick={() => !isSkill && onClick(item)}
        >
            <div className="relative overflow-hidden rounded-md card-hover">
                {/* Image */}
                <div className="aspect-video bg-[#232323] overflow-hidden">
                    {item.image ? (
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                            }}
                        />
                    ) : null}
                    {/* Fallback gradient */}
                    <div
                        className={`w-full h-full flex items-center justify-center ${item.image ? 'hidden' : 'flex'}`}
                        style={{
                            background: `linear-gradient(135deg, ${getGradientColors(item.id)})`
                        }}
                    >
                        <span className="text-4xl font-bold text-white/30 font-display">
                            {item.title.charAt(0)}
                        </span>
                    </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-white font-semibold text-sm md:text-base line-clamp-1">
                            {item.title}
                        </h3>
                        {item.company && (
                            <p className="text-[#E50914] text-xs mt-1">{item.company}</p>
                        )}
                        {isSkill ? (
                            <div className="flex flex-wrap gap-1 mt-2">
                                {item.skills.slice(0, 3).map((skill, i) => (
                                    <span key={i} className="skill-badge text-[10px]">
                                        {skill}
                                    </span>
                                ))}
                                {item.skills.length > 3 && (
                                    <span className="skill-badge text-[10px]">
                                        +{item.skills.length - 3}
                                    </span>
                                )}
                            </div>
                        ) : (
                            <div className="flex flex-wrap gap-1 mt-2">
                                {item.techStack?.slice(0, 3).map((tech, i) => (
                                    <span key={i} className="skill-badge text-[10px]">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Netflix-style match badge */}
                {!isSkill && (
                    <div className="absolute top-2 left-2 bg-[#E50914] text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        {item.type === 'internship' ? 'EXPERIENCE' : 'PROJECT'}
                    </div>
                )}
            </div>

            {/* Title below card (visible on mobile) */}
            <div className="mt-2 md:hidden">
                <h3 className="text-white text-sm font-medium line-clamp-1">{item.title}</h3>
                {item.company && (
                    <p className="text-[#808080] text-xs">{item.company}</p>
                )}
            </div>
        </motion.div>
    );
}

function getGradientColors(id) {
    const gradients = {
        // Internships
        celebal: '#1a237e, #4a148c',
        ey: '#1b5e20, #33691e',
        gpcssi: '#b71c1c, #880e4f',
        // Projects
        'customer-segmentation': '#1565c0, #0d47a1',
        'fraud-detection': '#c62828, #b71c1c',
        'social-media-trends': '#6a1b9a, #4527a0',
        // Publications
        'ganga-river': '#006064, #004d40',
        'deepfake-detection': '#4a148c, #311b92',
        // Skills
        'data-analysis': '#0277bd, #01579b',
        visualization: '#e65100, #bf360c',
        'ml-engineering': '#2e7d32, #1b5e20',
        'business-skills': '#7b1fa2, #6a1b9a',
    };
    return gradients[id] || '#E50914, #b71c1c';
}
