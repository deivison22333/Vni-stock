
import React from 'react';
import { Product } from './types';
import { ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

export const STORE_NAME = "VNI STORE";
export const WHATSAPP_NUMBER = "5528999089721";
export const ADMIN_PASSWORD = "2009";
export const PIX_KEY = "e4193aaa-3016-4ffa-bce4-55f8ff760691";

// Imagem do logo fornecida pelo usuário (placeholder representativo do estilo)
export const LOGO_URL = "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Conta Level Max - Soul Guitar + CDK',
    description: 'Conta focada em PVP com os melhores itens do jogo. Pronta para combate com Soul Guitar e Cursed Dual Katana.',
    price: 150.00,
    items: ['Level 2550', 'Cursed Dual Katana', 'Soul Guitar', 'Fruta Dragon (Ingerida)', '60M Bounty'],
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
    rating: 5.0,
    reviewsCount: 124
  },
  {
    id: '2',
    name: 'Iniciante Pro - Buddha V2',
    description: 'Perfeita para quem quer farmar rápido sem esforço. Buddha já despertada e Gamepass de 2x Money.',
    price: 45.00,
    items: ['Level 1500', 'Buddha V2 (Full Awake)', 'Sharkman Karate', '2x Money (Gamepass)'],
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?q=80&w=2071&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 89
  },
  {
    id: '3',
    name: 'Godhuman + Leopard Full',
    description: 'Conta rara com Leopard permanente e Godhuman no máximo. Ideal para colecionadores e jogadores hardcore.',
    price: 280.00,
    items: ['Level Max', 'Leopard Permanente', 'Godhuman', 'Dark Coat', 'Haki do Observação V2'],
    status: 'sold_out',
    imageUrl: 'https://images.unsplash.com/photo-1605899435973-ca2d1a8861cf?q=80&w=1935&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 56
  }
];

export const BENEFITS = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-purple-500" />,
    title: "Segurança Total",
    description: "Todas as contas passam por um rigoroso processo de verificação antes de serem listadas."
  },
  {
    icon: <Zap className="w-8 h-8 text-purple-500" />,
    title: "Entrega Rápida",
    description: "Após o envio do comprovante no WhatsApp, iniciamos o processo de entrega manualmente."
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-purple-500" />,
    title: "Atendimento Humano",
    description: "Nada de bots. Você conversa diretamente com nossa equipe para tirar todas as suas dúvidas."
  }
];
