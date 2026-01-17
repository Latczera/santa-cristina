import React from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { Anchor, Wind, ChevronRight } from 'lucide-react';
import { Image } from '../components/Image';
import HeroSlider from '../components/HeroSlider';

const Home: React.FC = () => {
    const navigate = useNavigate();
    
    return (
        <main className="w-full overflow-hidden bg-luxury-black">
            
            {/* HERO SLIDER */}
            <HeroSlider />

            {/* INTRO - Editorial & Statement */}
            <section className="py-32 bg-luxury-black relative z-10">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <Reveal width="100%">
                            <span className="text-luxury-gold text-xs uppercase tracking-[0.3em] mb-6 block">
                                The Ultimate Experience
                            </span>
                        </Reveal>
                        <Reveal width="100%" delay={0.2}>
                            <h2 className="font-serif text-4xl md:text-6xl text-white leading-tight mb-8">
                                Não vendemos apenas barcos.<br />
                                Entregamos <span className="italic text-gray-400">liberdade</span>.
                            </h2>
                        </Reveal>
                        <Reveal width="100%" delay={0.4}>
                            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
                                O Santa Cristina Luxury Group é o destino definitivo para quem busca o extraordinário. 
                                Nossa curadoria une a engenharia naval de ponta com o lifestyle mais exclusivo do Brasil.
                            </p>
                        </Reveal>
                        <Reveal width="100%" delay={0.6}>
                            <div className="flex justify-center">
                                <Button variant="text" onClick={() => navigate('/experience')} icon>
                                    Descubra Nossa Filosofia
                                </Button>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* CATEGORIES - Visual Showroom */}
            <section className="bg-luxury-dark py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Yachts Card */}
                        <motion.div 
                            className="group relative h-[70vh] cursor-pointer overflow-hidden rounded-sm"
                            onClick={() => navigate('/yachts')}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="absolute inset-0">
                                 <Image 
                                    src="https://images.unsplash.com/photo-1605281317010-fe5ffe79ba02?q=80&w=2000&auto=format&fit=crop" 
                                    className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                                 />
                            </div>
                            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-700" />
                            
                            <div className="absolute bottom-0 left-0 w-full p-12">
                                <Anchor className="text-luxury-gold mb-6 opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500" size={32} />
                                <h3 className="font-serif text-5xl text-white mb-2">Iates & Lanchas</h3>
                                <div className="h-[1px] w-12 bg-luxury-gold mb-4 group-hover:w-24 transition-all duration-500" />
                                <p className="text-gray-300 max-w-sm mb-6 opacity-80">
                                    Conforto supremo e design atemporal para suas navegações.
                                </p>
                                <span className="flex items-center gap-2 text-white uppercase tracking-widest text-xs font-semibold group-hover:gap-4 transition-all">
                                    Explorar Showroom <ChevronRight size={14} />
                                </span>
                            </div>
                        </motion.div>

                        {/* Jet Skis Card */}
                        <motion.div 
                            className="group relative h-[70vh] cursor-pointer overflow-hidden rounded-sm lg:mt-20" // Offset for magazine layout feel
                            onClick={() => navigate('/jetskis')}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="absolute inset-0">
                                <Image 
                                    src="https://images.unsplash.com/photo-1589169866872-463870634645?q=80&w=2000&auto=format&fit=crop" 
                                    className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                                 />
                            </div>
                            <div className="absolute inset-0 bg-blue-900/40 group-hover:bg-blue-900/20 mix-blend-multiply transition-colors duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            
                            <div className="absolute bottom-0 left-0 w-full p-12">
                                <Wind className="text-blue-400 mb-6 opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500" size={32} />
                                <h3 className="font-serif text-5xl text-white mb-2">Jet Skis</h3>
                                <div className="h-[1px] w-12 bg-blue-400 mb-4 group-hover:w-24 transition-all duration-500" />
                                <p className="text-gray-300 max-w-sm mb-6 opacity-80">
                                    Adrenalina e performance para os dias de sol.
                                </p>
                                <span className="flex items-center gap-2 text-white uppercase tracking-widest text-xs font-semibold group-hover:gap-4 transition-all">
                                    Explorar Modelos <ChevronRight size={14} />
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

             {/* PARALLAX STRIP */}
             <section className="relative h-[40vh] overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 fixed-background">
                    <Image 
                        src="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=2000&auto=format&fit=crop"
                        className="w-full h-full object-cover opacity-50"
                    />
                     <div className="absolute inset-0 bg-luxury-black/60" />
                </div>
                <div className="relative z-10 text-center">
                    <p className="font-serif text-3xl md:text-5xl text-white italic opacity-80">
                        "Luxury is in each detail."
                    </p>
                </div>
            </section>

        </main>
    );
};

export default Home;