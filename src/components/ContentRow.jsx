import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

export default function ContentRow({ category, onCardClick }) {
    const scrollRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const handleScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    const scroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = 340;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section id={category.id} className="py-6 md:py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row Header */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-4"
                >
                    <h2 className="text-xl md:text-2xl font-bold text-white font-display">
                        {category.title}
                    </h2>
                    {category.subtitle && (
                        <p className="text-[#808080] text-sm mt-1">{category.subtitle}</p>
                    )}
                </motion.div>
            </div>

            {/* Scrollable Row */}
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

                {/* Cards Container */}
                <div
                    ref={scrollRef}
                    onScroll={handleScroll}
                    className="flex gap-3 overflow-x-auto hide-scrollbar px-4 sm:px-6 lg:px-8 py-4"
                    style={{ scrollSnapType: 'x mandatory' }}
                >
                    {/* Left spacer for alignment */}
                    <div className="flex-shrink-0 w-[calc((100vw-1280px)/2)] hidden lg:block" />

                    {category.items.map((item, index) => (
                        <div key={item.id} style={{ scrollSnapAlign: 'start' }}>
                            <ProjectCard
                                item={item}
                                index={index}
                                onClick={onCardClick}
                            />
                        </div>
                    ))}

                    {/* Right spacer */}
                    <div className="flex-shrink-0 w-4" />
                </div>
            </div>
        </section>
    );
}
