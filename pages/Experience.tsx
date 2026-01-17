import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { Image } from '../components/Image';
import { Quote, Sparkles } from 'lucide-react';

const TESTIMONIALS = [
    {
        id: 1,
        text: "Comprar nosso iate com a Santa Cristina foi, sem dúvida, uma das melhores decisões da nossa vida. Desde o primeiro atendimento até a entrega, tudo foi impecável. Hoje cada passeio é uma lembrança inesquecível.",
        author: "Família S.",
        type: "Iate",
        image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: 2,
        text: "Sempre sonhei em ter um jet ski, mas a experiência foi muito além da compra. Fui orientado em cada detalhe e hoje aproveito cada momento na água. Foi a melhor compra que já fiz.",
        author: "Ricardo M.",
        type: "Jet Ski",
        image: "https://images.unsplash.com/photo-1589169866872-463870634645?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: 3,
        text: "Não foi apenas uma lancha, foi a realização de um sonho. O cuidado, a atenção e o profissionalismo da equipe fizeram toda a diferença. Somos extremamente gratos.",
        author: "Ana & Carlos",
        type: "Lancha",
        image: "https://images.unsplash.com/photo-1544645224-b1eb217fa32e?q=80&w=200&auto=format&fit=crop"
    }
];

// Reusable Elegant Divider
const Divider = () => (
    <div className="flex justify-center py-20 md:py-32 opacity-20">
        <motion.div 
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 100, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="h-[1px] bg-gradient-to-r from-transparent via-luxury-gold to-transparent"
        />
    </div>
);

const Experience: React.FC = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacityBackground = useTransform(scrollYProgress, [0, 0.5], [0.1, 0.3]);

    return (
        <main ref={containerRef} className="bg-luxury-black text-white relative min-h-screen selection:bg-luxury-gold selection:text-black overflow-hidden">
            
            {/* 1. LIVING BACKGROUND (Fundo Vivo) */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                {/* Base Gradient */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-luxury-navy/20 via-luxury-black to-luxury-black" />
                
                {/* Moving Orbs - Subtle movement */}
                <motion.div 
                    animate={{ 
                        x: [0, 100, 0], 
                        y: [0, -50, 0],
                        scale: [1, 1.1, 1],
                        opacity: [0.1, 0.2, 0.1] 
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-20%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-blue-900/10 blur-[120px]"
                />
                <motion.div 
                    animate={{ 
                        x: [0, -80, 0], 
                        y: [0, 60, 0],
                        scale: [1, 1.2, 1],
                        opacity: [0.05, 0.1, 0.05] 
                    }}
                    transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute bottom-[-10%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-luxury-gold/5 blur-[150px]"
                />
                
                {/* Grain Texture Overlay (Optional, using CSS pattern if available, or just opacity) */}
                <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay"></div>
            </div>

            <div className="relative z-10">
                {/* HEADER - FULL BLEED */}
                <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                    <motion.div style={{ y: yParallax }} className="absolute inset-0">
                        <Image 
                            src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=2000&auto=format&fit=crop" 
                            alt="Lifestyle champagne" 
                            className="w-full h-full object-cover scale-110"
                        />
                        <div className="absolute inset-0 bg-black/30" />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-luxury-black" />
                    </motion.div>
                    
                    <div className="relative z-10 text-center px-6 mix-blend-overlay">
                        <Reveal width="100%">
                             <h1 className="font-serif text-6xl md:text-9xl mb-4 text-white drop-shadow-lg tracking-tight">
                                Lifestyle
                             </h1>
                        </Reveal>
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 1 }}
                        >
                            <p className="text-lg uppercase tracking-[0.6em] font-light text-white/90">
                                Santa Cristina
                            </p>
                        </motion.div>
                    </div>

                    {/* Scroll Hint */}
                    <motion.div 
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <span className="text-[10px] uppercase tracking-widest">Explore</span>
                        <div className="w-[1px] h-12 bg-white" />
                    </motion.div>
                </section>

                {/* EDITORIAL SECTION 1 */}
                <section className="py-20 container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-20 items-center">
                        <div className="md:w-5/12">
                             <Reveal>
                                 <div className="flex items-center gap-3 mb-6">
                                    <span className="h-[1px] w-8 bg-luxury-gold"></span>
                                    <span className="text-luxury-gold text-xs uppercase tracking-widest">01. Liberdade</span>
                                 </div>
                                <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
                                    O horizonte não é o limite.<br/>
                                    <span className="italic text-gray-400">É o começo.</span>
                                </h2>
                                <p className="text-gray-400 leading-loose text-lg font-light text-justify">
                                    Navegar é uma forma de arte. É o momento em que o ruído do mundo desaparece e resta apenas o som do vento e da água. 
                                    Nossos clientes não buscam apenas um meio de transporte, mas um refúgio privado.
                                </p>
                            </Reveal>
                        </div>
                        <div className="md:w-7/12 w-full relative group">
                            <div className="aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-sm relative">
                                <Image 
                                    src="https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=2000&auto=format&fit=crop" 
                                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-luxury-navy/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            </div>
                            {/* Floating Element */}
                            <motion.div 
                                className="absolute -bottom-10 -left-10 bg-luxury-black border border-white/10 p-6 max-w-xs hidden md:block"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <p className="font-serif italic text-white text-lg">"Momentos que definem quem somos."</p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <Divider />

                {/* INTERLEAVED VISUAL SECTION - ATMOSPHERE */}
                <section className="py-10 relative overflow-hidden">
                    <div className="container mx-auto px-6 mb-12 text-center">
                        <Reveal width="100%">
                            <Sparkles className="mx-auto text-luxury-gold mb-4 opacity-70" size={24} />
                            <h3 className="font-serif text-3xl text-white italic">Detalhes que importam</h3>
                        </Reveal>
                    </div>
                    
                    {/* Masonry-style Grid for Textures */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-8 h-[60vh] md:h-[50vh]">
                        <motion.div 
                            className="relative overflow-hidden h-full group"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                        >
                            <Image 
                                src="https://images.unsplash.com/photo-1505033575518-a36ea2ef75ae?q=80&w=1200&auto=format&fit=crop" 
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                                alt="Texture Water"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                        </motion.div>
                        
                        <motion.div 
                            className="relative overflow-hidden h-full mt-0 md:-mt-12 mb-0 md:mb-12 group" // Offset for rhythm
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                        >
                            <Image 
                                src="https://images.unsplash.com/photo-1621275471769-e6aa344546d5?q=80&w=1200&auto=format&fit=crop" 
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                                alt="Texture Interior"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                <span className="font-serif text-2xl italic tracking-widest">Conforto</span>
                            </div>
                        </motion.div>

                        <motion.div 
                            className="relative overflow-hidden h-full group"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.4 }}
                        >
                            <Image 
                                src="https://images.unsplash.com/photo-1516939884455-14a5c9a4b772?q=80&w=1200&auto=format&fit=crop" 
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                                alt="Texture Sunset"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                        </motion.div>
                    </div>
                </section>

                <Divider />

                {/* EDITORIAL SECTION 2 */}
                <section className="py-20 container mx-auto px-6">
                    <div className="flex flex-col md:flex-row-reverse gap-20 items-center">
                         <div className="md:w-5/12">
                             <Reveal>
                                 <div className="flex items-center gap-3 mb-6">
                                    <span className="h-[1px] w-8 bg-luxury-gold"></span>
                                    <span className="text-luxury-gold text-xs uppercase tracking-widest">02. Exclusividade</span>
                                 </div>
                                <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
                                    Design que emociona.<br/>
                                    <span className="italic text-gray-400">Conforto que acolhe.</span>
                                </h2>
                                <p className="text-gray-400 leading-loose text-lg font-light text-justify">
                                    Cada embarcação selecionada pelo Santa Cristina Luxury Group passa por um rigoroso critério de excelência. 
                                    Materiais nobres, tecnologia de ponta e um design que desafia o convencional.
                                </p>
                            </Reveal>
                        </div>
                        <div className="md:w-7/12 w-full">
                            <div className="aspect-[16/9] overflow-hidden rounded-sm relative group">
                                 <Image 
                                    src="https://images.unsplash.com/photo-1618398284534-19266f8e7a00?q=80&w=2000&auto=format&fit=crop" 
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-8 left-8">
                                    <p className="text-white font-serif text-xl">Design Italiano</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* TESTIMONIALS - ENHANCED */}
                <section className="py-32 relative">
                    {/* Background accent for this section */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-luxury-dark/50 to-transparent pointer-events-none" />
                    
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="text-center mb-24">
                            <Reveal width="100%">
                                <span className="text-luxury-gold text-xs uppercase tracking-[0.3em] mb-4 block">
                                    Legado
                                </span>
                            </Reveal>
                            <Reveal width="100%" delay={0.2}>
                                <h2 className="font-serif text-4xl md:text-6xl text-white">
                                    Histórias Reais
                                </h2>
                            </Reveal>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {TESTIMONIALS.map((item, index) => (
                                 <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: index * 0.2 }}
                                    viewport={{ once: true }}
                                    className="relative bg-white/[0.02] backdrop-blur-sm p-10 border border-white/5 group hover:border-luxury-gold/30 hover:bg-white/[0.05] transition-all duration-700 hover:-translate-y-2"
                                >
                                    <Quote className="text-luxury-gold mb-8 opacity-40 group-hover:opacity-100 transition-opacity duration-500 transform group-hover:scale-110" size={40} />
                                    
                                    <p className="text-gray-300 font-light leading-relaxed text-lg mb-10 min-h-[140px] italic">
                                        "{item.text}"
                                    </p>
                                    
                                    <div className="flex items-center gap-5 border-t border-white/5 pt-8 group-hover:border-white/10 transition-colors">
                                         <div className="w-14 h-14 rounded-full overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 ring-1 ring-white/10 group-hover:ring-luxury-gold/50">
                                             <Image src={item.image} className="w-full h-full object-cover" />
                                         </div>
                                         <div>
                                             <h4 className="text-white font-serif text-base tracking-wide group-hover:text-luxury-gold transition-colors">{item.author}</h4>
                                             <span className="text-gray-500 text-xs uppercase tracking-widest">{item.type}</span>
                                         </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
                
                {/* FINAL FULL BLEED QUOTE */}
                <section className="h-[50vh] flex items-center justify-center bg-fixed bg-center bg-cover relative" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1437719417032-8595fd9e9dc6?q=80&w=2000&auto=format&fit=crop')" }}>
                    <div className="absolute inset-0 bg-black/60" />
                    <div className="relative z-10 text-center px-6">
                        <Reveal>
                            <h3 className="font-serif text-3xl md:text-5xl text-white italic leading-tight">
                                "O verdadeiro luxo é viver o momento."
                            </h3>
                        </Reveal>
                    </div>
                </section>

            </div>
        </main>
    );
};

export default Experience;