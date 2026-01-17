import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PRODUCTS } from '../constants';
import { ProductCategory } from '../types';
import { Reveal } from '../components/Reveal';
import { Image } from '../components/Image';
import Button from '../components/Button';
import { ArrowUpRight, Zap, Droplets, Gauge } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const JetSkis: React.FC = () => {
    const jets = PRODUCTS.filter(p => p.category === ProductCategory.JETSKI);
    const navigate = useNavigate();
    const { scrollY } = useScroll();
    const yHero = useTransform(scrollY, [0, 800], [0, 300]);

    return (
        <main className="bg-luxury-black min-h-screen overflow-hidden">
            
            {/* HERO SECTION - ENERGY & WATER */}
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                <motion.div 
                    style={{ y: yHero }}
                    className="absolute inset-0 z-0"
                >
                    <Image 
                        src="https://images.unsplash.com/photo-1589169866872-463870634645?q=80&w=2000&auto=format&fit=crop" 
                        alt="Jet Ski Action" 
                        className="w-full h-full object-cover"
                    />
                    {/* Dark Blue overlay for "Deep Ocean" vibe */}
                    <div className="absolute inset-0 bg-gradient-to-b from-luxury-navy/40 via-luxury-black/20 to-luxury-black" />
                </motion.div>

                <div className="relative z-10 text-center px-6">
                    <Reveal width="100%">
                         <h2 className="text-blue-400 uppercase tracking-[0.5em] text-sm font-bold mb-4 drop-shadow-lg">
                            Performance & Luxury on Water
                        </h2>
                    </Reveal>
                    <Reveal width="100%" delay={0.2}>
                        <h1 className="font-serif text-7xl md:text-9xl text-white mb-6 italic tracking-tighter drop-shadow-2xl">
                            JET SKI
                        </h1>
                    </Reveal>
                    <Reveal width="100%" delay={0.4}>
                         <p className="text-gray-200 text-lg md:text-xl font-light max-w-xl mx-auto drop-shadow-md">
                            Domine as ondas com a nossa seleção de máquinas de alta performance.
                        </p>
                    </Reveal>
                    
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="mt-12"
                    >
                        <div className="animate-bounce text-white/50">
                            <span className="text-xs uppercase tracking-widest">Explore a Coleção</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CATALOG SECTION - DYNAMIC GRID */}
            <section className="py-20 container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
                    <div>
                        <Reveal>
                            <h2 className="font-serif text-4xl text-white mb-2">Máquinas em Destaque</h2>
                        </Reveal>
                    </div>
                    <div className="hidden md:block">
                        <p className="text-gray-400 text-xs uppercase tracking-widest">
                            {jets.length} Modelos Disponíveis
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {jets.map((jet, index) => (
                        <motion.div 
                            key={jet.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative h-[600px] cursor-pointer overflow-hidden border border-white/5 bg-luxury-dark/50"
                            onClick={() => navigate('/contact')}
                        >
                            {/* Image Background */}
                            <div className="absolute inset-0 overflow-hidden">
                                <motion.div 
                                    className="h-full w-full"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.8 }}
                                >
                                    <Image 
                                        src={jet.imageUrl} 
                                        alt={jet.name} 
                                        className="h-full w-full object-cover"
                                    />
                                </motion.div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-500" />
                            </div>

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="bg-blue-600/20 text-blue-400 px-3 py-1 text-[10px] uppercase tracking-widest font-bold backdrop-blur-md border border-blue-500/30">
                                            {jet.specs.power}
                                        </span>
                                    </div>
                                    <h3 className="font-serif text-3xl md:text-4xl text-white mb-3 group-hover:text-blue-100 transition-colors">
                                        {jet.name}
                                    </h3>
                                    <div className="h-[1px] w-12 bg-blue-500 mb-4 group-hover:w-full transition-all duration-700" />
                                    
                                    <p className="text-gray-300 text-sm mb-6 line-clamp-2 opacity-80 group-hover:opacity-100">
                                        {jet.description}
                                    </p>

                                    {/* Specs Grid - Reveals on Hover */}
                                    <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                        <div className="text-center">
                                            <Zap size={16} className="text-luxury-gold mx-auto mb-2" />
                                            <span className="block text-white text-sm font-bold">{jet.specs.speed}</span>
                                            <span className="text-[10px] text-gray-500 uppercase">Velocidade</span>
                                        </div>
                                        <div className="text-center border-l border-white/10">
                                            <Gauge size={16} className="text-luxury-gold mx-auto mb-2" />
                                            <span className="block text-white text-sm font-bold">{jet.specs.power}</span>
                                            <span className="text-[10px] text-gray-500 uppercase">Potência</span>
                                        </div>
                                        <div className="text-center border-l border-white/10">
                                            <div className="flex items-center justify-center gap-1 text-luxury-gold mb-2">
                                                <span className="text-xs">Ver</span>
                                                <ArrowUpRight size={14} />
                                            </div>
                                            <span className="text-[10px] text-gray-500 uppercase">Detalhes</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ACTION GALLERY - EMOTION & LIFESTYLE */}
            <section className="py-20 bg-luxury-dark relative overflow-hidden">
                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-3xl" />
                
                <div className="container mx-auto px-6 mb-12">
                    <Reveal>
                        <h2 className="font-serif text-4xl text-white mb-2 italic">Jet Ski in <span className="text-blue-500">Action</span></h2>
                        <p className="text-gray-400 text-sm uppercase tracking-widest">Liberdade sem limites</p>
                    </Reveal>
                </div>

                {/* Horizontal Scroll Gallery */}
                <div className="flex overflow-x-auto pb-8 gap-6 px-6 no-scrollbar snap-x">
                    {[
                        "https://images.unsplash.com/photo-1564694202779-bc908c327862?q=80&w=1200&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1629814423233-0c464c1c7388?q=80&w=1200&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1600174828136-1279a04a60b5?q=80&w=1200&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop"
                    ].map((src, idx) => (
                        <div key={idx} className="min-w-[80vw] md:min-w-[400px] h-[300px] relative rounded-sm overflow-hidden snap-center flex-shrink-0 group">
                            <Image 
                                src={src} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                <span className="text-white font-serif italic text-xl">Lifestyle</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 container mx-auto px-6 text-center">
                <Reveal width="100%">
                    <h3 className="font-serif text-4xl md:text-5xl text-white mb-8">
                        Pronto para acelerar?
                    </h3>
                    <p className="text-gray-400 mb-12 max-w-2xl mx-auto text-lg">
                        Nossos especialistas estão prontos para ajudar você a escolher a máquina perfeita para o seu estilo de navegação.
                    </p>
                    <div className="flex flex-col md:flex-row gap-6 justify-center">
                        <Button onClick={() => navigate('/contact')} icon className="bg-blue-600 hover:bg-blue-500 text-white border-transparent">
                            Solicitar Atendimento
                        </Button>
                        <Button variant="outline" onClick={() => navigate('/contact')}>
                            Consultar Disponibilidade
                        </Button>
                    </div>
                </Reveal>
            </section>
        </main>
    );
};

export default JetSkis;