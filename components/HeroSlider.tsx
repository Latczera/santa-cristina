import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HERO_SLIDES } from '../constants';
import Button from './Button';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Image } from './Image';

const HeroSlider: React.FC = () => {
    const [current, setCurrent] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
        }, 6000); // 6 seconds per slide
        return () => clearInterval(timer);
    }, []);

    const slideVariants = {
        enter: { opacity: 0, scale: 1.1 },
        center: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 1 }
    };

    return (
        <div className="relative h-screen w-full overflow-hidden bg-luxury-black">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={current}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="absolute inset-0 z-0"
                >
                    <motion.div 
                        className="w-full h-full relative"
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1.0 }}
                        transition={{ duration: 7, ease: "linear" }} // Ken Burns Effect
                    >
                        <Image 
                            src={HERO_SLIDES[current].image} 
                            alt={HERO_SLIDES[current].title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
                        {/* Darker overlay on left for text readability */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
                    </motion.div>
                </motion.div>
            </AnimatePresence>

            {/* Static Brand Overlay - Always present */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full z-20 pointer-events-none">
                <div className="container mx-auto px-6">
                    <motion.div
                         initial={{ opacity: 0, y: 20 }}
                         animate={{ opacity: 1, y: 0 }}
                         transition={{ duration: 1, delay: 0.5 }}
                         className="max-w-4xl"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-[1px] w-12 bg-luxury-gold" />
                            <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-semibold">
                                Luxury in Motion
                            </span>
                        </div>

                        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-white mb-4 tracking-tight leading-none drop-shadow-2xl">
                            SANTA CRISTINA
                            <span className="block text-2xl md:text-4xl lg:text-5xl mt-2 font-light italic opacity-90 font-serif">
                                Luxury Group
                            </span>
                        </h1>
                    </motion.div>
                </div>
            </div>

            {/* Dynamic Slide Content - Changes with slide */}
            <div className="absolute bottom-32 left-0 w-full z-20 pointer-events-none">
                <div className="container mx-auto px-6 flex justify-between items-end">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.5 }}
                            className="max-w-lg"
                        >
                            <h2 className="text-white text-3xl font-serif mb-2">{HERO_SLIDES[current].title}</h2>
                            <p className="text-gray-300 font-light text-sm tracking-wide">{HERO_SLIDES[current].subtitle}</p>
                        </motion.div>
                    </AnimatePresence>

                    {/* Progress Indicators */}
                    <div className="flex gap-3 mb-2">
                        {HERO_SLIDES.map((_, idx) => (
                            <div 
                                key={idx} 
                                className={`h-[2px] transition-all duration-500 ${idx === current ? 'w-12 bg-luxury-gold' : 'w-6 bg-white/30'}`} 
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Floating Action Buttons - Bottom Right */}
            <div className="absolute bottom-12 right-6 md:right-12 z-30 flex flex-col md:flex-row gap-4">
                 <Button 
                    onClick={() => navigate('/yachts')} 
                    className="backdrop-blur-md bg-white/10 hover:bg-white text-white hover:text-black border-white/20"
                >
                    Ver Iates
                 </Button>
                 <Button 
                    onClick={() => navigate('/jetskis')} 
                    className="backdrop-blur-md bg-white/10 hover:bg-blue-600 text-white border-white/20 hover:border-blue-600"
                >
                    Ver Jet Skis
                 </Button>
                 <Button 
                    variant="primary"
                    onClick={() => navigate('/contact')} 
                    icon
                >
                    Atendimento Privado
                 </Button>
            </div>

            {/* Scroll Hint */}
            <motion.div 
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-60"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white to-transparent" />
            </motion.div>
        </div>
    );
};

export default HeroSlider;