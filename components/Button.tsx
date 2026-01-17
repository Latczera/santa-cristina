import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'outline' | 'text';
    className?: string;
    icon?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', className = '', icon = false }) => {
    // Buttons are now sleeker, with slightly smaller padding and wider tracking for a premium feel
    const baseStyles = "relative overflow-hidden px-8 py-3 text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-500 flex items-center justify-center gap-3 group border border-transparent";
    
    const variants = {
        primary: "bg-white text-luxury-black hover:bg-luxury-gold hover:text-white", // Clean white to Gold
        outline: "border-white/30 text-white hover:border-luxury-gold hover:text-luxury-gold", // Subtle outline
        text: "text-white/80 hover:text-luxury-gold p-0 justify-start"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onClick={onClick}
        >
            <span className="relative z-10 flex items-center gap-2">
                {children}
                {icon && <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" />}
            </span>
        </motion.button>
    );
};

export default Button;