import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Image } from './Image';

interface ProductCardProps {
    product: Product;
    variant?: 'elegant' | 'dynamic'; // Elegant for Yachts, Dynamic for Jets
}

const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'elegant' }) => {
    const navigate = useNavigate();

    const hoverAnimation = variant === 'dynamic' 
        ? { y: -10, rotateX: 2, rotateY: 2, scale: 1.01 } 
        : { y: -10 };

    return (
        <motion.div 
            className="group relative h-[60vh] min-h-[500px] w-full cursor-pointer bg-luxury-black overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onClick={() => navigate('/contact')}
        >
            {/* Image Container */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div 
                    className="w-full h-full"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
                >
                    <Image 
                        src={product.imageUrl} 
                        alt={product.name} 
                        className="h-full w-full"
                    />
                </motion.div>
                
                {/* Gradient Overlays - Subtle */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Content Content - Floating at bottom */}
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 flex flex-col justify-end h-full">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-[0.25,1,0.5,1]">
                    <span className="text-luxury-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-3 block opacity-80">
                        {product.category === 'YACHT' ? 'Collection' : 'Performance'}
                    </span>
                    
                    <h3 className="font-serif text-3xl md:text-4xl text-white mb-2 leading-tight">
                        {product.name}
                    </h3>
                    
                    <div className="w-0 group-hover:w-12 h-[1px] bg-luxury-gold transition-all duration-700 my-4" />

                    <div className="overflow-hidden max-h-0 group-hover:max-h-40 transition-all duration-700 ease-in-out">
                         <p className="text-gray-300 text-sm leading-relaxed max-w-md mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                            {product.description}
                        </p>
                        
                        <div className="flex items-center justify-between border-t border-white/10 pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                             <div className="flex gap-6 text-xs text-gray-400 uppercase tracking-widest">
                                {product.specs.length && <span>{product.specs.length}</span>}
                                {product.specs.speed && <span>{product.specs.speed}</span>}
                             </div>
                             <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-white hover:text-luxury-gold transition-colors">
                                Detalhes <ArrowUpRight size={14} />
                             </span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;