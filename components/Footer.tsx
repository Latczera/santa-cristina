import React from 'react';
import { Anchor, Instagram, Facebook, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-luxury-dark border-t border-white/10 pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <Anchor className="text-luxury-gold" size={28} />
                            <div>
                                <h2 className="font-serif text-xl tracking-widest text-white">SANTA CRISTINA</h2>
                                <span className="text-xs uppercase tracking-[0.2em] text-gray-500">Luxury Group</span>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Redefinindo o luxo náutico. Uma experiência exclusiva para quem busca a liberdade absoluta sobre as águas.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="col-span-1">
                        <h3 className="font-serif text-lg text-white mb-6">Explorar</h3>
                        <ul className="space-y-4">
                            <li><Link to="/yachts" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm uppercase tracking-wide">Iates</Link></li>
                            <li><Link to="/jetskis" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm uppercase tracking-wide">Jet Skis</Link></li>
                            <li><Link to="/experience" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm uppercase tracking-wide">Lifestyle</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-luxury-gold transition-colors text-sm uppercase tracking-wide">Sobre Nós</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-span-1">
                        <h3 className="font-serif text-lg text-white mb-6">Contato</h3>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-400">
                                <Mail size={16} className="text-luxury-gold" />
                                <span className="text-sm">{CONTACT_INFO.email}</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <span className="text-luxury-gold font-bold">WhatsApp:</span>
                                <span className="text-sm">{CONTACT_INFO.phone}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="col-span-1">
                         <h3 className="font-serif text-lg text-white mb-6">Social</h3>
                         <div className="flex gap-4">
                             <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-luxury-gold hover:border-luxury-gold hover:text-black transition-all duration-300">
                                 <Instagram size={18} />
                             </a>
                             <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-luxury-gold hover:border-luxury-gold hover:text-black transition-all duration-300">
                                 <Facebook size={18} />
                             </a>
                         </div>
                    </div>
                </div>
                
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-xs tracking-wider">
                        &copy; {new Date().getFullYear()} Santa Cristina Luxury Group. Todos os direitos reservados.
                    </p>
                    <p className="text-gray-700 text-xs tracking-wider">
                        Desenvolvido com excelência.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;