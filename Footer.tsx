
import React from 'react';
import { STORE_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-purple-900/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-gamer text-2xl font-bold italic purple-glow mb-4">{STORE_NAME}</h3>
            <p className="text-gray-400 leading-relaxed max-w-md">
              A maior loja de contas Blox Fruits do Brasil. Oferecemos as melhores contas, com os itens mais raros e segurança garantida para você dominar os mares.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-purple-400 transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Políticas de Privacidade</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Como Comprar</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Suporte WhatsApp</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Aviso Legal</h4>
            <p className="text-sm text-gray-500">
              Não temos afiliação direta com a Roblox Corporation ou com os criadores de Blox Fruits. Todas as marcas registradas pertencem aos seus respectivos donos.
            </p>
          </div>
        </div>
        
        <div className="pt-8 border-t border-purple-900/20 flex flex-col md:row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} {STORE_NAME}. Todos os direitos reservados.
          </p>
          <div className="flex gap-4">
            <div className="h-8 w-12 bg-gray-800 rounded flex items-center justify-center text-[10px] text-gray-400 font-bold uppercase">PIX</div>
            <div className="h-8 w-12 bg-gray-800 rounded flex items-center justify-center text-[10px] text-gray-400 font-bold uppercase">Manual</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
