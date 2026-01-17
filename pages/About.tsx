import React from 'react';
import { Reveal } from '../components/Reveal';
import { Image } from '../components/Image';

const About: React.FC = () => {
    return (
        <main className="bg-luxury-black text-white pt-40 pb-20">
            <div className="container mx-auto px-6">
                
                {/* Intro */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
                    <div>
                        <Reveal>
                            <h1 className="font-serif text-5xl md:text-7xl mb-12">Nossa <br/> <span className="text-luxury-gold italic">Essência</span></h1>
                        </Reveal>
                    </div>
                    <div className="pt-4 md:pt-10">
                        <Reveal delay={0.2}>
                            <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-200">
                                "O Santa Cristina Luxury Group nasceu de uma paixão genuína pelo mar e do desejo de elevar o padrão náutico no Brasil."
                            </p>
                        </Reveal>
                    </div>
                </div>

                {/* Main Content */}
                <div className="border-t border-white/10 pt-20 grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-1">
                         <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-luxury-gold mb-6">Manifesto</h3>
                    </div>
                    <div className="md:col-span-2 space-y-10">
                        <p className="text-gray-400 leading-loose">
                            Não somos apenas revendedores; somos curadores de experiências. Entendemos que adquirir um iate ou uma lancha é a realização de um sonho complexo, que envolve técnica, estética e emoção. 
                        </p>
                        <p className="text-gray-400 leading-loose">
                            Nossa missão é guiar nossos clientes através dessa jornada com transparência absoluta, segurança jurídica e um atendimento que antecipa necessidades. Do primeiro contato até o pós-venda, garantimos uma navegação tranquila.
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-10">
                             <div className="bg-white/5 p-8 hover:bg-white/10 transition-colors duration-500">
                                 <h4 className="font-serif text-xl mb-4">Curadoria</h4>
                                 <p className="text-sm text-gray-400">Seleção rigorosa das melhores marcas globais.</p>
                             </div>
                             <div className="bg-white/5 p-8 hover:bg-white/10 transition-colors duration-500">
                                 <h4 className="font-serif text-xl mb-4">Concierge</h4>
                                 <p className="text-sm text-gray-400">Gestão burocrática e operacional completa.</p>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Visual Break */}
                <div className="mt-32 h-[50vh] w-full overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-1000">
                     <Image 
                        src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=2000&auto=format&fit=crop" 
                        className="w-full h-full object-cover"
                     />
                </div>

            </div>
        </main>
    );
};

export default About;