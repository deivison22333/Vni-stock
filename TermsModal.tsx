
import React from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { STORE_NAME } from '../constants';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative bg-slate-900 border border-purple-500/30 w-full max-w-lg rounded-2xl p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-purple-500" />
            <h2 className="text-xl font-bold font-gamer tracking-wide">Aviso Importante – Termos da Loja</h2>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4 text-gray-300 mb-8 bg-black/30 p-4 rounded-xl border border-white/5">
          <p className="font-semibold text-purple-400">
            Leia atentamente antes de prosseguir com a compra:
          </p>
          <ul className="space-y-3">
            <li className="flex gap-3 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
              <span>Ao prosseguir, você declara estar ciente de que a <strong>entrega não é automática</strong>.</span>
            </li>
            <li className="flex gap-3 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
              <span>Após a confirmação do pagamento, um <strong>profissional responsável irá entrar em contato</strong> para realizar a entrega manual do produto.</span>
            </li>
            <li className="flex gap-3 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
              <span>O prazo de atendimento inicia-se somente após o envio do comprovante de pagamento no WhatsApp.</span>
            </li>
            <li className="flex gap-3 text-sm">
              <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
              <span>Ao clicar em "Aceitar e Continuar", você concorda com todos os termos da {STORE_NAME}.</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onClose}
            className="flex-1 py-3 px-6 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all"
          >
            Cancelar
          </button>
          <button 
            onClick={onConfirm}
            className="flex-1 py-3 px-6 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all"
          >
            Aceitar e Continuar
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;
