
import React from 'react';
import { ShoppingCart, User, Gamepad2 } from 'lucide-react';
import { STORE_NAME } from '../constants';

interface HeaderProps {
  onNavigate: (view: any) => void;
  isAdmin: boolean;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, isAdmin }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0a0518]/90 backdrop-blur-md border-b border-purple-900/50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div 
          onClick={() => onNavigate('store')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="p-2 bg-purple-600 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.5)] group-hover:scale-110 transition-transform">
            <Gamepad2 className="w-6 h-6 text-white" />
          </div>
          <span className="font-gamer text-2xl font-bold tracking-wider purple-glow uppercase italic">
            {STORE_NAME}
          </span>
        </div>

        <nav className="flex items-center gap-6">
          <button 
            onClick={() => onNavigate('store')}
            className="text-gray-300 hover:text-purple-400 font-medium transition-colors hidden md:block"
          >
            Início
          </button>
          <button 
            onClick={() => onNavigate('store')}
            className="text-gray-300 hover:text-purple-400 font-medium transition-colors hidden md:block"
          >
            Produtos
          </button>
          <div className="h-6 w-px bg-purple-900/50 hidden md:block"></div>
          
          {isAdmin ? (
             <button 
              onClick={() => onNavigate('admin-dashboard')}
              className="flex items-center gap-2 bg-purple-700/20 text-purple-400 border border-purple-500/30 px-4 py-2 rounded-full hover:bg-purple-700/30 transition-all"
            >
              <User className="w-4 h-4" />
              Painel Admin
            </button>
          ) : (
            <button 
              onClick={() => onNavigate('admin-login')}
              className="text-gray-400 hover:text-purple-400 transition-colors"
            >
              <User className="w-6 h-6" />
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
