import { Download, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero({ personal }) {
    const scrollToAbout = (e) => {
        e.preventDefault();
        const element = document.querySelector('#critically-acclaimed');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-start overflow-hidden"
        >
            {/* Background with gradient overlay */}
            <div className="absolute inset-0">
                {/* Abstract AI visualization background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#141414] to-[#1a0a0a]">
                    {/* Animated grid pattern */}
                    <div
                        className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: `
                linear-gradient(rgba(229, 9, 20, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(229, 9, 20, 0.1) 1px, transparent 1px)
              `,
                            backgroundSize: '50px 50px'
                        }}
                    />
                    {/* Radial glow */}
                    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#E50914] rounded-full blur-[150px] opacity-20" />
                    <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-purple-600 rounded-full blur-[120px] opacity-10" />
                </div>

                {/* Bottom gradient fade */}
                <div className="absolute bottom-0 left-0 right-0 h-40 gradient-bottom" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
                >
                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-[#E50914] font-semibold text-sm md:text-base tracking-widest uppercase mb-4"
                    >
                        {personal.title}
                    </motion.p>

                    {/* Main Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold font-display mb-6"
                    >
                        <span className="text-white">Hi, I'm </span>
                        <span className="text-gradient">{personal.name}</span>
                    </motion.h1>

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-lg md:text-xl text-[#b3b3b3] mb-4 leading-relaxed"
                    >
                        {personal.tagline}
                    </motion.p>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-base md:text-lg text-[#808080] mb-8 leading-relaxed max-w-2xl"
                    >
                        {personal.description}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="flex flex-wrap gap-4"
                    >
                        <a
                            href={personal.resume || '/resume.pdf'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary flex items-center gap-2 text-base"
                        >
                            <Download size={20} />
                            View Resume
                        </a>
                        <button
                            onClick={scrollToAbout}
                            className="btn-secondary flex items-center gap-2 text-base"
                        >
                            <User size={20} />
                            About Me
                        </button>
                    </motion.div>

                    {/* Quick Stats */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="mt-12 flex gap-8 md:gap-12"
                    >
                        <div>
                            <p className="text-3xl md:text-4xl font-bold text-white">3+</p>
                            <p className="text-sm text-[#808080]">Internships</p>
                        </div>
                        <div>
                            <p className="text-3xl md:text-4xl font-bold text-white">5+</p>
                            <p className="text-sm text-[#808080]">Projects</p>
                        </div>
                        <div>
                            <p className="text-3xl md:text-4xl font-bold text-white">2</p>
                            <p className="text-sm text-[#808080]">Publications</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-[#808080] rounded-full flex justify-center">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-1.5 h-3 bg-[#E50914] rounded-full mt-2"
                    />
                </div>
            </motion.div>
        </section>
    );
}
