
import React, { useState } from 'react';
import { Copy, Check, MessageCircle, QrCode, X } from 'lucide-react';
import { PIX_KEY, WHATSAPP_NUMBER } from '../constants';
import { Product } from '../types';

interface PixModalProps {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
}

const PixModal: React.FC<PixModalProps> = ({ isOpen, product, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !product) return null;

  const handleCopyAndRedirect = () => {
    navigator.clipboard.writeText(PIX_KEY);
    setCopied(true);
    
    // Auto redirect after a brief moment so user sees the "Copied" state
    setTimeout(() => {
      const message = encodeURIComponent(`Olá, fiz o pagamento via PIX do produto "${product.name}" e estou enviando o comprovante.`);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
      setCopied(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-slate-900 border border-purple-500/30 w-full max-w-md rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in duration-300 overflow-hidden">
        {/* Decorative background blur */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-600/20 blur-[60px] rounded-full"></div>
        
        <div className="flex items-center justify-between mb-8 relative">
          <h2 className="text-2xl font-bold font-gamer uppercase italic purple-glow">Finalizar Pagamento</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="bg-black/40 rounded-2xl p-6 border border-white/5 mb-8 text-center">
          <div className="mb-4 inline-block p-4 bg-white rounded-xl">
             <QrCode className="w-32 h-32 text-slate-900" />
          </div>
          <p className="text-gray-400 text-sm mb-1 uppercase font-bold tracking-widest">Valor a pagar</p>
          <p className="text-4xl font-black font-gamer text-white mb-4">R$ {product.price.toFixed(2)}</p>
          
          <div className="space-y-2 text-left bg-slate-800/50 p-4 rounded-xl border border-purple-500/20">
            <label className="text-[10px] font-bold text-purple-400 uppercase">Chave PIX (Aleatória)</label>
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                readOnly 
                value={PIX_KEY}
                className="bg-transparent text-xs text-white font-mono w-full outline-none overflow-hidden text-ellipsis"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 relative">
          <button 
            onClick={handleCopyAndRedirect}
            className={`w-full py-4 flex items-center justify-center gap-3 rounded-xl font-bold transition-all transform hover:scale-[1.02] active:scale-95 ${
              copied 
                ? 'bg-green-600 text-white' 
                : 'bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                Chave Copiada!
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                Copiar Chave e Ir para WhatsApp
              </>
            )}
          </button>
          
          <p className="text-[10px] text-center text-gray-500 uppercase font-bold px-4">
            Após copiar a chave e realizar o pagamento, você será redirecionado para enviar o comprovante.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PixModal;
