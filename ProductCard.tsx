
import React from 'react';
import { Product } from '../types';
import { ShoppingCart, BadgeCheck, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const isSoldOut = product.status === 'sold_out';

  return (
    <div className={`group relative bg-slate-900/50 border border-purple-900/40 rounded-2xl overflow-hidden transition-all duration-300 card-glow flex flex-col ${isSoldOut ? 'opacity-75 grayscale' : ''}`}>
      {/* Product Image */}
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0518] via-transparent to-transparent opacity-60"></div>
        
        {isSoldOut ? (
          <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg z-10">
            Esgotado
          </div>
        ) : (
          <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg z-10">
            Em Estoque
          </div>
        )}

        {/* Floating Rating on Image */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-white/10 px-2 py-1 rounded-lg flex items-center gap-1 z-10">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span className="text-[10px] font-bold text-white">{product.rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-semibold text-purple-400 uppercase tracking-widest">Garantida</span>
          </div>
          <span className="text-[10px] text-gray-500 font-bold uppercase">{product.reviewsCount} Avaliações</span>
        </div>
        
        <h3 className="font-gamer text-xl font-bold mb-3 text-white group-hover:text-purple-400 transition-colors uppercase italic">
          {product.name}
        </h3>
        
        <p className="text-gray-400 text-sm line-clamp-2 mb-4 flex-1 leading-relaxed">
          {product.description}
        </p>

        {/* Star UI Display */}
        <div className="flex gap-0.5 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} 
            />
          ))}
        </div>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-purple-900/20">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Preço</span>
            <span className="text-2xl font-bold text-white font-gamer">
              R$ {product.price.toFixed(2)}
            </span>
          </div>
          
          <button 
            disabled={isSoldOut}
            onClick={() => onClick(product)}
            className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-bold transition-all shadow-lg active:scale-95 ${
              isSoldOut 
                ? 'bg-gray-700 cursor-not-allowed text-gray-400' 
                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.3)] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
