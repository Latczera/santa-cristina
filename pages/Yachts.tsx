import React from 'react';
import { PRODUCTS } from '../constants';
import { ProductCategory } from '../types';
import ProductCard from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

const Yachts: React.FC = () => {
    const yachts = PRODUCTS.filter(p => p.category === ProductCategory.YACHT);

    return (
        <main className="pt-40 pb-20 bg-luxury-black min-h-screen">
            <div className="container mx-auto px-6">
                <div className="mb-32 flex flex-col items-center text-center">
                    <Reveal width="fit-content">
                        <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4 block">
                            Showroom Exclusivo
                        </span>
                    </Reveal>
                    <Reveal width="100%">
                        <h1 className="font-serif text-5xl md:text-7xl text-white mb-8">Iates & Lanchas</h1>
                    </Reveal>
                    <Reveal width="100%" delay={0.2}>
                         <div className="w-[1px] h-24 bg-gradient-to-b from-luxury-gold to-transparent mx-auto" />
                    </Reveal>
                </div>

                <div className="space-y-24">
                    {yachts.map((yacht, index) => (
                        <div key={yacht.id} className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                            {/* For a true luxurious feel, we use large cards that take up most space */}
                            <div className="md:col-span-12">
                                <ProductCard product={yacht} variant="elegant" />
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Minimal CTA */}
                <div className="mt-40 text-center">
                    <h3 className="font-serif text-3xl text-white mb-6">Busca Personalizada</h3>
                    <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                        Além do nosso acervo, oferecemos um serviço de hunting para encontrar a embarcação dos seus sonhos em qualquer lugar do mundo.
                    </p>
                    <a href="/#/contact" className="inline-block border border-white/20 px-10 py-4 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500">
                        Solicitar Atendimento
                    </a>
                </div>
            </div>
        </main>
    );
};

export default Yachts;