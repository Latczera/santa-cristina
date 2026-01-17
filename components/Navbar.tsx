import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Anchor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Início', path: '/' },
        { name: 'Iates', path: '/yachts' },
        { name: 'Jet Skis', path: '/jetskis' },
        { name: 'Experiência', path: '/experience' },
        { name: 'Sobre', path: '/about' },
        { name: 'Contato', path: '/contact' },
    ];

    const navBg = scrolled ? 'bg-luxury-black/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent';

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${navBg}`}>
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo */}
                <div 
                    onClick={() => navigate('/')} 
                    className="flex items-center gap-3 cursor-pointer group"
                >
                    <div className="p-2 border border-luxury-gold/30 rounded-full group-hover:border-luxury-gold transition-colors duration-500">
                        <Anchor className="text-luxury-gold" size={24} />
                    </div>
                    <div>
                        <h1 className="font-serif text-lg tracking-widest text-white leading-none">SANTA CRISTINA</h1>
                        <span className="text-[0.6rem] uppercase tracking-[0.2em] text-gray-400 group-hover:text-luxury-gold transition-colors">Luxury Group</span>
                    </div>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-sm uppercase tracking-widest transition-all duration-300 hover:text-luxury-gold relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-luxury-gold after:transition-all hover:after:w-full ${isActive ? 'text-luxury-gold after:w-full' : 'text-gray-300'}`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Mobile Menu Toggle */}
                <button 
                    className="md:hidden text-white"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-luxury-black/95 backdrop-blur-xl border-b border-white/10 p-8 flex flex-col gap-6 md:hidden shadow-2xl"
                    >
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `text-lg font-serif tracking-widest text-center py-2 border-b border-white/5 ${isActive ? 'text-luxury-gold' : 'text-white'}`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;