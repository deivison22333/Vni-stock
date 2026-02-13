
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Store, 
  LayoutDashboard, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit3, 
  CheckCircle, 
  XCircle,
  MessageCircle,
  ArrowLeft,
  Info,
  Star
} from 'lucide-react';
import { Product, ViewState, AuthState } from './types';
import { 
  STORE_NAME, 
  INITIAL_PRODUCTS, 
  WHATSAPP_NUMBER, 
  ADMIN_PASSWORD, 
  BENEFITS 
} from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import TermsModal from './components/TermsModal';
import PixModal from './components/PixModal';
import ParticleBackground from './components/ParticleBackground';

const App: React.FC = () => {
  // Persistence Logic
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('vni_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [authState, setAuthState] = useState<AuthState>(() => {
    const saved = localStorage.getItem('vni_auth');
    return saved ? JSON.parse(saved) : { isLoggedIn: false };
  });

  const [currentView, setCurrentView] = useState<ViewState>('store');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isPixModalOpen, setIsPixModalOpen] = useState(false);
  
  // Admin form state
  const [loginPassword, setLoginPassword] = useState('');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formProduct, setFormProduct] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    status: 'available',
    items: [],
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
    rating: 5.0,
    reviewsCount: 100
  });

  // Effects
  useEffect(() => {
    localStorage.setItem('vni_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('vni_auth', JSON.stringify(authState));
  }, [authState]);

  // Handlers
  const handleBuyClick = (product: Product) => {
    setSelectedProduct(product);
    setIsTermsModalOpen(true);
  };

  const confirmTerms = () => {
    setIsTermsModalOpen(false);
    setIsPixModalOpen(true);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginPassword === ADMIN_PASSWORD) {
      setAuthState({ isLoggedIn: true });
      setCurrentView('admin-dashboard');
      setLoginPassword('');
    } else {
      alert('Senha incorreta!');
    }
  };

  const handleLogout = () => {
    setAuthState({ isLoggedIn: false });
    setCurrentView('store');
  };

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      setProducts(prev => prev.map(p => p.id === isEditing ? { ...formProduct, id: isEditing } as Product : p));
    } else {
      const newProduct: Product = {
        ...formProduct,
        id: Math.random().toString(36).substr(2, 9)
      } as Product;
      setProducts(prev => [...prev, newProduct]);
    }
    resetForm();
  };

  const deleteProduct = (id: string) => {
    if (window.confirm('Tem certeza que deseja remover este produto?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const resetForm = () => {
    setIsEditing(null);
    setFormProduct({
      name: '',
      description: '',
      price: 0,
      status: 'available',
      items: [],
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
      rating: 5.0,
      reviewsCount: 100
    });
  };

  const startEdit = (product: Product) => {
    setIsEditing(product.id);
    setFormProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleStatus = (id: string) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, status: p.status === 'available' ? 'sold_out' : 'available' } : p
    ));
  };

  // Views Rendering
  const renderStore = () => (
    <div className="space-y-20 pb-20 relative z-10">
      {/* Hero Section */}
      <section className="relative pt-10 pb-20 overflow-hidden min-h-[600px] flex items-center">
        {/* Thematic Background Overlay */}
        <div className="absolute inset-0 z-[-2] opacity-20 bg-[url('https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 z-[-1] bg-gradient-to-b from-transparent via-[#0a0518] to-[#0a0518]"></div>
        
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-purple-600/10 border border-purple-500/20 text-purple-400 text-sm font-bold uppercase tracking-widest mb-10 animate-pulse shadow-[0_0_15px_rgba(168,85,247,0.3)]">
            <Info className="w-4 h-4" />
            COMPRE AQUI JÁ! • ENTREGA MANUAL GARANTIDA
          </div>
          
          <div className="mb-8 relative inline-block group">
             {/* Glow behind logo text */}
             <div className="absolute inset-0 bg-purple-600/20 blur-[60px] rounded-full scale-110 group-hover:scale-125 transition-transform duration-1000"></div>
             
             <h1 className="text-7xl md:text-9xl font-gamer font-black italic leading-tight uppercase tracking-tighter drop-shadow-2xl relative">
              <span className="block text-white">VNI</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-700 animate-purple-pulse drop-shadow-[0_0_20px_rgba(168,85,247,0.6)]">
                STORE
              </span>
            </h1>
          </div>

          <p className="text-gray-300 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-12 font-medium italic">
            "A maior loja de contas Blox Fruits do Brasil." <br className="hidden md:block" />
            Domine os mares com itens lendários e segurança total.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#catalogo" className="w-full sm:w-auto px-12 py-5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.5)] transition-all transform hover:scale-105 active:scale-95 uppercase tracking-widest italic text-lg">
              Ver Catálogo
            </a>
            <button 
              onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank')}
              className="w-full sm:w-auto px-12 py-5 bg-slate-800/80 backdrop-blur-sm hover:bg-slate-700 text-white font-bold rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all flex items-center justify-center gap-3 uppercase tracking-widest italic text-lg shadow-xl"
            >
              <MessageCircle className="w-6 h-6 text-green-500" />
              Falar com Dono
            </button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BENEFITS.map((b, idx) => (
            <div key={idx} className="p-8 bg-slate-900/30 backdrop-blur-sm border border-purple-900/20 rounded-3xl flex flex-col items-center text-center hover:border-purple-500/40 transition-all group hover:bg-slate-900/50">
              <div className="mb-6 p-5 bg-purple-900/20 rounded-2xl group-hover:scale-110 group-hover:bg-purple-900/40 transition-all duration-500 shadow-inner">
                {b.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 uppercase italic font-gamer tracking-wide purple-glow">{b.title}</h3>
              <p className="text-gray-400 leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Catalog */}
      <section id="catalogo" className="max-w-7xl mx-auto px-4 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 relative">
          <div className="border-l-4 border-purple-600 pl-8">
            <h2 className="text-4xl md:text-6xl font-gamer font-bold italic uppercase purple-glow mb-2">Contas em Destaque</h2>
            <p className="text-gray-400 text-lg">Selecione sua conta e comece sua jornada hoje mesmo.</p>
          </div>
          <div className="flex items-center gap-3 text-sm bg-purple-900/30 px-6 py-3 rounded-full border border-purple-500/20 backdrop-blur-md">
            <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span>
            <span className="text-purple-200 font-bold uppercase tracking-widest">Loja Online 24h</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={handleBuyClick} 
            />
          ))}
        </div>
      </section>
    </div>
  );

  const renderAdminLogin = () => (
    <div className="min-h-[70vh] flex items-center justify-center px-4 relative z-10">
      <div className="w-full max-w-md bg-slate-900 border border-purple-500/30 p-8 rounded-3xl shadow-2xl backdrop-blur-xl">
        <div className="text-center mb-8">
          <div className="inline-flex p-5 bg-purple-600/10 rounded-2xl mb-4 border border-purple-500/20 shadow-inner">
            <LayoutDashboard className="w-12 h-12 text-purple-500" />
          </div>
          <h2 className="text-3xl font-bold font-gamer uppercase italic purple-glow">Painel de Acesso</h2>
          <p className="text-gray-400 text-sm mt-2">Identifique-se para gerenciar o inventário</p>
        </div>
        
        <form onSubmit={handleAdminLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Senha Mestra</label>
            <input 
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="w-full bg-black/60 border border-purple-900/50 rounded-xl p-4 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-700"
              placeholder="••••••••"
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-lg transition-all transform active:scale-95 uppercase tracking-widest italic"
          >
            Acessar Painel
          </button>
          <button 
            type="button"
            onClick={() => setCurrentView('store')}
            className="w-full py-3 text-gray-500 hover:text-purple-400 transition-colors text-sm font-bold uppercase"
          >
            Voltar ao Início
          </button>
        </form>
      </div>
    </div>
  );

  const renderAdminDashboard = () => (
    <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
      <div className="flex items-center justify-between mb-12 bg-slate-900/40 p-6 rounded-3xl border border-purple-500/10 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentView('store')}
            className="p-3 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors border border-white/5"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
             <h1 className="text-3xl font-gamer font-bold italic uppercase purple-glow">Gerenciamento VNI</h1>
             <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Painel Administrativo Ativo</p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-6 py-3 bg-red-600/10 text-red-500 border border-red-600/20 rounded-xl hover:bg-red-600/20 transition-all font-bold uppercase text-xs"
        >
          <LogOut className="w-4 h-4" />
          Deslogar
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Form Column */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900/60 border border-purple-900/30 rounded-3xl p-8 sticky top-24 backdrop-blur-xl shadow-2xl">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 italic uppercase font-gamer purple-glow">
              {isEditing ? <Edit3 className="w-6 h-6 text-purple-400" /> : <Plus className="w-6 h-6 text-purple-400" />}
              {isEditing ? 'Atualizar Item' : 'Novo Produto'}
            </h2>
            
            <form onSubmit={saveProduct} className="space-y-6">
              <div>
                <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1 block">Nome do Produto</label>
                <input 
                  type="text"
                  value={formProduct.name}
                  onChange={e => setFormProduct({...formProduct, name: e.target.value})}
                  className="w-full bg-black/50 border border-purple-900/40 rounded-xl p-3 text-sm outline-none focus:border-purple-500 transition-all"
                  placeholder="Ex: Conta Level Max CDK"
                  required
                />
              </div>
              <div>
                <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1 block">Breve Descrição</label>
                <textarea 
                  value={formProduct.description}
                  onChange={e => setFormProduct({...formProduct, description: e.target.value})}
                  className="w-full bg-black/50 border border-purple-900/40 rounded-xl p-3 text-sm outline-none focus:border-purple-500 h-24 transition-all"
                  placeholder="Descreva as vantagens da conta..."
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1 block">Preço (R$)</label>
                  <input 
                    type="number"
                    value={formProduct.price}
                    onChange={e => setFormProduct({...formProduct, price: parseFloat(e.target.value)})}
                    className="w-full bg-black/50 border border-purple-900/40 rounded-xl p-3 text-sm outline-none focus:border-purple-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1 block">Disponibilidade</label>
                  <select 
                    value={formProduct.status}
                    onChange={e => setFormProduct({...formProduct, status: e.target.value as any})}
                    className="w-full bg-black/50 border border-purple-900/40 rounded-xl p-3 text-sm outline-none focus:border-purple-500 transition-all"
                  >
                    <option value="available">Disponível</option>
                    <option value="sold_out">Esgotado</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1 block">Rating Fake (0-5)</label>
                  <input 
                    type="number"
                    step="0.1"
                    max="5"
                    min="0"
                    value={formProduct.rating}
                    onChange={e => setFormProduct({...formProduct, rating: parseFloat(e.target.value)})}
                    className="w-full bg-black/50 border border-purple-900/40 rounded-xl p-3 text-sm outline-none focus:border-purple-500 transition-all"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1 block">Nº de Avaliações</label>
                  <input 
                    type="number"
                    value={formProduct.reviewsCount}
                    onChange={e => setFormProduct({...formProduct, reviewsCount: parseInt(e.target.value)})}
                    className="w-full bg-black/50 border border-purple-900/40 rounded-xl p-3 text-sm outline-none focus:border-purple-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1 block">Link da Imagem</label>
                <input 
                  type="text"
                  value={formProduct.imageUrl}
                  onChange={e => setFormProduct({...formProduct, imageUrl: e.target.value})}
                  className="w-full bg-black/50 border border-purple-900/40 rounded-xl p-3 text-sm outline-none focus:border-purple-500 transition-all"
                  placeholder="https://imagem.com/foto.jpg"
                />
              </div>
              
              <div className="flex gap-4 pt-4">
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-xl transition-all transform active:scale-95 uppercase tracking-widest"
                >
                  {isEditing ? 'Salvar Alteração' : 'Cadastrar Produto'}
                </button>
                {isEditing && (
                  <button 
                    type="button"
                    onClick={resetForm}
                    className="px-5 py-4 bg-slate-800 hover:bg-slate-700 rounded-xl border border-white/5 transition-all shadow-lg"
                  >
                    <Trash2 className="w-5 h-5 text-gray-400" />
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* List Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-2">
             <h2 className="text-2xl font-bold font-gamer uppercase italic tracking-widest">Inventário da Loja ({products.length})</h2>
             <div className="h-px bg-gradient-to-r from-purple-500/50 to-transparent flex-1 ml-6"></div>
          </div>
          
          <div className="grid gap-4">
            {products.map(p => (
              <div key={p.id} className="bg-slate-900/60 border border-purple-900/20 p-5 rounded-2xl flex items-center gap-6 group hover:border-purple-500/40 transition-all backdrop-blur-md shadow-lg">
                <div className="relative overflow-hidden rounded-xl w-24 h-24 shrink-0 shadow-2xl">
                  <img src={p.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-xl truncate">{p.name}</h4>
                  <div className="flex items-center gap-4 mt-1">
                     <p className="text-purple-400 font-gamer font-bold text-lg">R$ {p.price.toFixed(2)}</p>
                     <div className="flex items-center gap-1.5 text-xs text-yellow-500 bg-yellow-500/5 px-2 py-0.5 rounded-full border border-yellow-500/10">
                       <Star className="w-3 h-3 fill-yellow-500" />
                       <span className="font-bold">{p.rating}</span>
                       <span className="text-gray-500 font-medium">({p.reviewsCount})</span>
                     </div>
                  </div>
                  <div className="mt-3">
                    <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest ${p.status === 'available' ? 'bg-green-600/10 text-green-500 border border-green-500/20' : 'bg-red-600/10 text-red-500 border border-red-500/20'}`}>
                      {p.status === 'available' ? 'Ativo na Loja' : 'Indisponível'}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => toggleStatus(p.id)}
                    title="Alternar Estoque"
                    className="p-3 text-gray-400 hover:text-blue-400 bg-slate-800 rounded-xl transition-all border border-white/5 active:scale-90"
                  >
                    {p.status === 'available' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                  </button>
                  <button 
                    onClick={() => startEdit(p)}
                    className="p-3 text-gray-400 hover:text-purple-400 bg-slate-800 rounded-xl transition-all border border-white/5 active:scale-90"
                  >
                    <Edit3 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => deleteProduct(p.id)}
                    className="p-3 text-gray-400 hover:text-red-400 bg-slate-800 rounded-xl transition-all border border-white/5 active:scale-90"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col selection:bg-purple-600 selection:text-white bg-[#0a0518]">
      <ParticleBackground />
      <Header onNavigate={setCurrentView} isAdmin={authState.isLoggedIn} />
      
      <main className="flex-1 relative">
        {currentView === 'store' && renderStore()}
        {currentView === 'admin-login' && renderAdminLogin()}
        {currentView === 'admin-dashboard' && renderAdminDashboard()}
      </main>

      <Footer />

      <TermsModal 
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
        onConfirm={confirmTerms}
      />

      <PixModal 
        isOpen={isPixModalOpen}
        product={selectedProduct}
        onClose={() => setIsPixModalOpen(false)}
      />

      {/* Floating WhatsApp Bubble */}
      <button 
        onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank')}
        className="fixed bottom-8 right-8 z-[60] bg-green-600 p-5 rounded-3xl shadow-[0_0_30px_rgba(22,163,74,0.5)] hover:scale-110 active:scale-90 transition-all text-white border-4 border-white/10 group overflow-hidden"
      >
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <MessageCircle className="w-8 h-8 relative z-10" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-white/20"></span>
        </span>
      </button>
    </div>
  );
};

export default App;
