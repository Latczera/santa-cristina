import React, { useState } from 'react';
import { CONTACT_INFO } from '../constants';
import Button from '../components/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { Phone, Mail, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
    const [formState, setFormState] = useState({
        name: '',
        contact: '',
        interest: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [focusedField, setFocusedField] = useState<string | null>(null);

    const interests = ['Iates & Lanchas', 'Jet Skis', 'Venda da minha embarcação', 'Outros Assuntos'];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate submission
        setTimeout(() => setIsSubmitted(true), 1500);
    };

    const handleWhatsApp = () => {
        const text = `Olá, meu nome é ${formState.name}. Tenho interesse em: ${formState.interest}. ${formState.message}`;
        window.open(`https://wa.me/${CONTACT_INFO.phoneClean}?text=${encodeURIComponent(text)}`, '_blank');
    };

    return (
        <main className="bg-luxury-black min-h-screen relative overflow-hidden selection:bg-luxury-gold selection:text-black">
            
            {/* 1. IMMERSIVE BACKGROUND */}
            <div className="fixed inset-0 z-0">
                <div 
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566576912902-192f1f0a28f7?q=80&w=2000&auto=format&fit=crop')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/90 to-luxury-black/60" />
                {/* Animated Particles/Dust */}
                <div className="absolute inset-0 bg-noise opacity-[0.05] mix-blend-overlay" />
            </div>

            <div className="relative z-10 pt-32 pb-20 container mx-auto px-6">
                
                {/* HERO SECTION */}
                <div className="max-w-4xl mb-20">
                    <Reveal width="100%">
                        <div className="flex items-center gap-4 mb-6">
                             <div className="h-[1px] w-12 bg-luxury-gold" />
                             <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-semibold">
                                Concierge
                            </span>
                        </div>
                    </Reveal>
                    <Reveal width="100%" delay={0.2}>
                        <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight">
                            O primeiro passo para uma <br/>
                            <span className="italic text-gray-400">experiência inesquecível.</span>
                        </h1>
                    </Reveal>
                    <Reveal width="100%" delay={0.4}>
                        <p className="text-gray-300 text-lg font-light max-w-xl leading-relaxed">
                            Fale com nossos especialistas em experiências náuticas de alto padrão. 
                            Estamos prontos para atender você com a exclusividade que você merece.
                        </p>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    
                    {/* LEFT COLUMN: CONTACT INFO CARDS */}
                    <div className="lg:col-span-5 space-y-6">
                        <Reveal delay={0.6} width="100%">
                            <div className="space-y-6">
                                {/* WhatsApp Card */}
                                <motion.div 
                                    whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.08)" }}
                                    className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 group cursor-pointer transition-all duration-500 rounded-sm"
                                    onClick={() => window.open(`https://wa.me/${CONTACT_INFO.phoneClean}`, '_blank')}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <Phone className="text-luxury-gold" size={24} />
                                        <ArrowRight className="text-white/20 group-hover:text-luxury-gold transform group-hover:translate-x-1 transition-all duration-500" size={20} />
                                    </div>
                                    <h3 className="text-white font-serif text-xl mb-1">WhatsApp & Telefone</h3>
                                    <p className="text-gray-400 text-sm mb-4">Atendimento prioritário e ágil.</p>
                                    <p className="text-white font-mono tracking-widest">{CONTACT_INFO.phone}</p>
                                </motion.div>

                                {/* Email Card */}
                                <motion.div 
                                    whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.08)" }}
                                    className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 group cursor-pointer transition-all duration-500 rounded-sm"
                                    onClick={() => window.location.href = `mailto:${CONTACT_INFO.email}`}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <Mail className="text-luxury-gold" size={24} />
                                        <ArrowRight className="text-white/20 group-hover:text-luxury-gold transform group-hover:translate-x-1 transition-all duration-500" size={20} />
                                    </div>
                                    <h3 className="text-white font-serif text-xl mb-1">E-mail</h3>
                                    <p className="text-gray-400 text-sm mb-4">Para solicitações detalhadas.</p>
                                    <p className="text-white font-mono tracking-widest text-sm break-all">{CONTACT_INFO.email}</p>
                                </motion.div>

                                {/* Location/Trust Card */}
                                <div className="p-8 border border-transparent">
                                    <div className="flex items-center gap-3 mb-4">
                                        <MapPin className="text-gray-500" size={20} />
                                        <span className="text-gray-400 text-xs uppercase tracking-widest">Brasil • Global</span>
                                    </div>
                                    <p className="text-gray-500 italic font-serif text-lg leading-relaxed">
                                        "Cada contato é tratado de forma única, assim como cada embarcação que entregamos. Sua privacidade e satisfação são nossa prioridade absoluta."
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* RIGHT COLUMN: PREMIUM FORM */}
                    <div className="lg:col-span-7">
                        <Reveal delay={0.8} width="100%">
                            <div className="bg-luxury-black/80 backdrop-blur-xl border border-white/10 p-10 md:p-12 relative overflow-hidden">
                                {/* Decorative Glow */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/5 rounded-full blur-[100px] pointer-events-none" />

                                <AnimatePresence mode="wait">
                                    {!isSubmitted ? (
                                        <motion.form 
                                            key="form"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            onSubmit={handleSubmit} 
                                            className="space-y-12 relative z-10"
                                        >
                                            {/* Name Input */}
                                            <div className="relative group">
                                                <label className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase text-xs tracking-widest ${focusedField === 'name' || formState.name ? '-top-6 text-luxury-gold text-[10px]' : 'top-2 text-gray-500'}`}>
                                                    Seu Nome
                                                </label>
                                                <input 
                                                    type="text"
                                                    value={formState.name}
                                                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                                                    onFocus={() => setFocusedField('name')}
                                                    onBlur={() => setFocusedField(null)}
                                                    className="w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-luxury-gold transition-colors duration-500"
                                                    required
                                                />
                                            </div>

                                            {/* Contact Input */}
                                            <div className="relative group">
                                                <label className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase text-xs tracking-widest ${focusedField === 'contact' || formState.contact ? '-top-6 text-luxury-gold text-[10px]' : 'top-2 text-gray-500'}`}>
                                                    WhatsApp ou E-mail
                                                </label>
                                                <input 
                                                    type="text"
                                                    value={formState.contact}
                                                    onChange={(e) => setFormState({...formState, contact: e.target.value})}
                                                    onFocus={() => setFocusedField('contact')}
                                                    onBlur={() => setFocusedField(null)}
                                                    className="w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-luxury-gold transition-colors duration-500"
                                                    required
                                                />
                                            </div>

                                            {/* Interest Selection (Tags) */}
                                            <div className="space-y-4">
                                                <label className="uppercase text-xs tracking-widest text-gray-500 block">
                                                    Tenho interesse em
                                                </label>
                                                <div className="flex flex-wrap gap-3">
                                                    {interests.map((item) => (
                                                        <button
                                                            key={item}
                                                            type="button"
                                                            onClick={() => setFormState({...formState, interest: item})}
                                                            className={`px-6 py-3 text-xs uppercase tracking-wider border transition-all duration-300 ${
                                                                formState.interest === item 
                                                                ? 'bg-luxury-gold text-black border-luxury-gold font-semibold' 
                                                                : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30 hover:text-white'
                                                            }`}
                                                        >
                                                            {item}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Message Input */}
                                            <div className="relative group">
                                                <label className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase text-xs tracking-widest ${focusedField === 'message' || formState.message ? '-top-6 text-luxury-gold text-[10px]' : 'top-2 text-gray-500'}`}>
                                                    Mensagem (Opcional)
                                                </label>
                                                <textarea 
                                                    rows={3}
                                                    value={formState.message}
                                                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                                                    onFocus={() => setFocusedField('message')}
                                                    onBlur={() => setFocusedField(null)}
                                                    className="w-full bg-transparent border-b border-white/20 py-2 text-white outline-none focus:border-luxury-gold transition-colors duration-500 resize-none"
                                                />
                                            </div>

                                            {/* Submit Button */}
                                            <div className="pt-6">
                                                <Button 
                                                    className="w-full bg-white text-black hover:bg-luxury-gold hover:text-white h-14" 
                                                    icon
                                                    onClick={handleWhatsApp}
                                                >
                                                    Solicitar Atendimento Exclusivo
                                                </Button>
                                                <p className="text-center text-white/20 text-[10px] uppercase tracking-widest mt-4">
                                                    Responderemos em breve
                                                </p>
                                            </div>
                                        </motion.form>
                                    ) : (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="h-[500px] flex flex-col items-center justify-center text-center"
                                        >
                                            <div className="w-20 h-20 rounded-full bg-luxury-gold/10 flex items-center justify-center mb-8 border border-luxury-gold/20">
                                                <CheckCircle2 className="text-luxury-gold" size={40} />
                                            </div>
                                            <h3 className="text-3xl font-serif text-white mb-4">Solicitação Recebida</h3>
                                            <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
                                                Agradecemos seu contato. Um de nossos especialistas entrará em contato em breve para dar início ao seu atendimento exclusivo.
                                            </p>
                                            <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                                                Voltar
                                            </Button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Contact;