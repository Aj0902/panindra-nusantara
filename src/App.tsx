/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  Music, 
  Grid3X3, 
  Utensils, 
  Wind, 
  Sparkle, 
  Search, 
  Plus, 
  Camera, 
  Map as MapIcon, 
  ChevronRight, 
  Library, 
  Lightbulb,
  Info,
  Menu,
  X
} from 'lucide-react';

// --- Assets Import ---
import AssetBarong from '../Aset Panindra/Barong.png';
import AssetRaflesia from '../Aset Panindra/Bunga Raflesia.png';
import AssetCandi from '../Aset Panindra/Candi.png';
import AssetKawung from '../Aset Panindra/Kawung.png';
import AssetKeris from '../Aset Panindra/Keris.png';
import AssetLogo from '../Aset Panindra/Logo.png';
import AssetMegaMendung from '../Aset Panindra/Mega Mendung.png';


// --- Types ---

interface CultureAsset {
  id: string;
  name: string;
  type: 'Rupa' | 'Swara' | 'Corak' | 'Rasa' | 'Aroma' | 'Citra';
  description: string;
  origin: string;
  image?: string;
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-panindra-dark/90 backdrop-blur-md border-b border-panindra-border h-[70px] px-6 md:px-12 flex justify-between items-center transition-all">
      <div className="flex items-center gap-3">
        <img src={AssetLogo} alt="Panindra Logo" className="w-8 h-8 blend-asset-gold object-contain" />
        <span className="font-serif text-2xl font-bold tracking-[2px] text-panindra-gold">PANINDRA</span>
      </div>
      
      <div className="hidden md:flex gap-8">
        {['Home', 'Filosofi', 'RAKA Library', 'CIPTA Studio', 'Peta Budaya'].map((item) => (
          <a 
            key={item}
            href={`#${item.toLowerCase().split(' ')[0]}`} 
            onClick={() => setActiveTab(item)}
            className={`nav-item pb-1 ${activeTab === item ? 'active' : ''}`}
          >
            {item}
          </a>
        ))}
      </div>

      <button className="md:hidden text-panindra-text" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <Menu />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-panindra-dark border-b border-panindra-border p-6 flex flex-col gap-4 md:hidden z-50 shadow-2xl"
          >
            {['Home', 'Filosofi', 'RAKA Library', 'CIPTA Studio', 'Peta Budaya'].map((item) => (
               <a key={item} href={`#${item.toLowerCase().split(' ')[0]}`} onClick={() => setIsOpen(false)} className="nav-item">
                 {item}
               </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="hero" className="relative min-h-[100vh] flex flex-col items-center justify-center pt-[70px] px-6 overflow-hidden bg-panindra-dark">
    {/* Pattern Background */}
    <div 
      className="absolute inset-0 bg-pattern pointer-events-none" 
      style={{ backgroundImage: `url(${AssetKawung})` }} 
    />
    
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-panindra-dark/80 to-panindra-dark pointer-events-none" />

    {/* Floating Fractal Icons */}
    <motion.img 
      src={AssetBarong} 
      alt="Barong" 
      className="absolute -left-20 top-20 w-96 h-96 blend-asset-gold opacity-10 pointer-events-none"
      animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.img 
      src={AssetKeris} 
      alt="Keris" 
      className="absolute right-10 top-40 w-64 h-64 blend-asset-gold opacity-20 pointer-events-none"
      animate={{ y: [0, 30, 0], rotate: [-10, 0, -10] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.img 
      src={AssetCandi} 
      alt="Candi" 
      className="absolute left-1/4 bottom-10 w-80 h-80 blend-asset-gold opacity-10 pointer-events-none"
      animate={{ y: [0, -15, 0], scale: [1, 1.05, 1] }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
    />

    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="text-center max-w-4xl z-10"
    >
      <h1 className="font-serif text-6xl md:text-8xl font-bold mb-6 tracking-tighter text-panindra-gold gold-glow italic relative">
        Panindra Nusantara
      </h1>
      <p className="text-lg md:text-xl text-panindra-text/80 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
        Membangun Ekonomi Budaya Melalui Kecerdasan Pancaindra Digital
      </p>
      
      <div className="flex flex-wrap justify-center gap-6">
        <button className="px-10 py-4 bg-panindra-gold text-black font-bold rounded-sm hover:scale-105 transition-all flex items-center gap-2 tracking-widest text-xs uppercase shadow-[0_0_20px_rgba(212,175,55,0.4)]">
          Eksplorasi RAKA <Library size={16} />
        </button>
        <button className="px-10 py-4 bg-panindra-dark/50 backdrop-blur-sm border border-panindra-gold/50 text-panindra-gold font-bold rounded-sm hover:bg-panindra-gold/10 transition-all flex items-center gap-2 tracking-widest text-xs uppercase">
          Mulai Mencipta <Sparkle size={16} />
        </button>
      </div>
    </motion.div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1 }}
      className="absolute bottom-12 flex flex-col items-center opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
      onClick={() => document.getElementById('filosofi')?.scrollIntoView({ behavior: 'smooth' })}
    >
      <div className="text-[10px] uppercase tracking-widest text-panindra-gold mb-2 font-mono">Gulir Ke Bawah</div>
      <div className="w-[1px] h-16 bg-gradient-to-b from-panindra-gold to-transparent" />
    </motion.div>
  </section>
);

const FilosofiSection = () => {
  const senses = [
    { icon: <Eye size={24} />, title: "Rupa", text: "Dimensi visual dari budaya — arsitektur, ornamen, warna.", color: "text-blue-400" },
    { icon: <Music size={24} />, title: "Swara", text: "Lanskap audio tradisi — gamelan, nyanyian rakyat.", color: "text-purple-400" },
    { icon: <Grid3X3 size={24} />, title: "Corak", text: "Motif dan tekstur tradisional — batik, tenun, ukiran.", color: "text-amber-400" },
    { icon: <Utensils size={24} />, title: "Rasa", text: "Cita rasa Nusantara — bumbu tradisional, teknik memasak.", color: "text-red-400" },
    { icon: <Wind size={24} />, title: "Aroma", text: "Jejak aromaterapi lokal — rempah, dupa, bunga ritual.", color: "text-green-400" },
    { icon: <Lightbulb size={24} />, title: "Citra", text: "Narasi filosofis dan spiritual — cerita rakyat, intuisi.", color: "text-emerald-400" },
  ];

  return (
    <section id="filosofi" className="relative py-32 px-6 overflow-hidden border-t border-panindra-border">
      {/* Pattern Background */}
      <div 
        className="absolute inset-0 bg-pattern pointer-events-none" 
        style={{ backgroundImage: `url(${AssetMegaMendung})`, opacity: 0.05 }} 
      />
      
      <div className="max-w-7xl mx-auto relative z-10">
      <div className="mb-16">
        <h2 className="section-title">Filosofi Pancaindra</h2>
        <p className="section-subtitle italic">Inti transformasi budaya menjadi sistem pengetahuan digital yang hidup.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 px-1 bg-panindra-border overflow-hidden rounded-sm">
        {senses.map((sense, idx) => (
          <div 
            key={idx}
            className="bg-panindra-dark p-10 flex flex-col gap-6 group hover:bg-panindra-surface transition-colors"
          >
            <div className={`${sense.color} mb-2 bg-white/5 w-12 h-12 rounded-sm flex items-center justify-center transition-all`}>
              {sense.icon}
            </div>
            <div>
              <h3 className="text-xl font-serif text-panindra-gold mb-3">{sense.title}</h3>
              <p className="text-panindra-dim text-sm leading-relaxed">{sense.text}</p>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

const RakaLibrary = () => {
  const samples = [
    { name: "Wayang Kulit", loc: "Jawa Tengah" },
    { name: "Tari Kecak", loc: "Bali" },
    { name: "Rumah Gadang", loc: "Sumatera Barat" },
    { name: "Bunga Raflesia", loc: "Bengkulu" },
  ];
  
  const visualAssets = [AssetKeris, AssetCandi, AssetBarong, AssetRaflesia];

  return (
    <section id="raka" className="py-24 px-6 bg-panindra-surface border-y border-panindra-border">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="section-title">Sorotan Budaya Nusantara</h2>
          <p className="section-subtitle">Pemusatan data warisan budaya tak benda Indonesia dalam format digital yang modern.</p>
          
          <div className="flex flex-col gap-3">
            {samples.map((item, idx) => (
              <div key={idx} className="culture-item group cursor-pointer">
                <div>
                  <div className="font-bold text-sm tracking-wide group-hover:text-panindra-gold transition-colors">{item.name}</div>
                  <div className="text-[10px] text-panindra-dim uppercase tracking-wider mt-1">{item.loc}</div>
                </div>
                <div className="text-panindra-gold opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronRight size={18} />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-sm italic text-panindra-dim text-center lg:text-left">
            "Mengenal masa lalu untuk menjaga masa depan."
          </div>
        </div>

        <div className="glass-card flex flex-col border-panindra-border">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-serif text-2xl">Arsip Digital</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-panindra-dim w-3 h-3" />
              <input 
                type="text" 
                placeholder="Cari..." 
                className="bg-white/5 border border-panindra-border rounded-sm py-1.5 pl-8 pr-4 text-xs focus:outline-none focus:border-panindra-gold transition-all"
              />
            </div>
          </div>
          
          <div className="flex-1 grid grid-cols-2 gap-4">
             {visualAssets.map((asset, idx) => (
               <div key={idx} className="aspect-square bg-panindra-dark border border-panindra-border rounded-sm flex items-center justify-center group overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-panindra-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img 
                    src={asset} 
                    alt={`Archive ${idx}`} 
                    className="w-1/2 h-1/2 object-contain blend-asset group-hover:blend-asset-gold group-hover:scale-110 transition-all duration-500"
                  />
               </div>
             ))}
          </div>
          
          <button className="mt-8 text-xs font-mono text-panindra-gold tracking-widest uppercase flex items-center gap-2 hover:translate-x-2 transition-transform">
            Buka Arsip Lengkap <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};

const CiptaStudio = () => {
  return (
    <section id="cipta" className="py-24 px-6 bg-panindra-dark overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <div className="bg-panindra-surface border border-panindra-border p-10 rounded-sm relative overflow-hidden">
            <span className="badge-soon absolute top-6 right-6">Segera Hadir</span>
            <h3 className="font-serif text-3xl mb-4">Lestari AI Assistant</h3>
            <p className="text-panindra-dim text-sm leading-relaxed mb-8">
              Tanyakan apa saja tentang sejarah, filosofi, dan cara pelestarian adat istiadat setempat. Laboratorium kreatif yang mengintegrasikan DNA budaya Nusantara.
            </p>
            
            <div className="bg-panindra-dark border border-panindra-border rounded-sm py-3 px-4 text-xs text-panindra-dim italic">
              Mulai percakapan... (Input dinonaktifkan untuk demo)
            </div>
            
            <div className="mt-8 flex flex-wrap gap-4">
               {['Cipta-Rupa', 'Cipta-Swara', 'Cipta-Corak'].map(feat => (
                 <div key={feat} className="text-[10px] font-mono uppercase tracking-widest text-panindra-gold border border-panindra-gold/30 px-3 py-1 rounded-sm bg-panindra-gold/5">
                   {feat}
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="section-title">CIPTA: AI Cultural Studio</h2>
          <p className="section-subtitle leading-loose italic">
            Platform AI terintegrasi yang memungkinkan Anda untuk "mencipta dari budaya". 
            Bukan sekadar digitalisasi, melainkan reinkarnasi warisan Nusantara dalam konteks masa kini.
          </p>
          
          <button className="px-10 py-4 bg-panindra-gold text-black font-bold text-xs tracking-widest uppercase rounded-sm hover:scale-105 transition-all">
            Pelajari Teknologi AI Kami
          </button>
        </div>
      </div>
    </section>
  );
};

const MapBudaya = () => (
  <section id="map" className="py-24 px-6 bg-panindra-dark relative overflow-hidden">
    {/* Pattern Background */}
    <div 
      className="absolute inset-0 bg-pattern pointer-events-none" 
      style={{ backgroundImage: `url(${AssetMegaMendung})`, opacity: 0.05 }} 
    />
    
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="mb-12">
        <h2 className="section-title">Peta Budaya Nusantara</h2>
        <p className="section-subtitle">Visualisasi data warisan budaya tak benda melalui pemetaan geografis digital.</p>
      </div>
      
      <div className="aspect-[21/9] w-full bg-panindra-surface border border-panindra-border rounded-sm relative overflow-hidden group">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#1a1a1a_0%,#0a0a0a_100%)] opacity-50" />
         
         <div className="absolute top-[60%] left-[20%] group">
            <div className="w-2 h-2 bg-panindra-gold rounded-full shadow-[0_0_10px_#D4AF37] animate-pulse" />
            <span className="absolute mt-3 text-[10px] text-panindra-dim whitespace-nowrap -translate-x-1/2">Sumatera: Songket</span>
         </div>
         
         <div className="absolute top-[70%] left-[45%]">
            <div className="w-2 h-2 bg-panindra-gold rounded-full shadow-[0_0_10px_#D4AF37] animate-pulse delay-100" />
            <span className="absolute mt-3 text-[10px] text-panindra-dim whitespace-nowrap -translate-x-1/2">Jawa: Wayang Kulit</span>
         </div>

         <div className="absolute top-[50%] left-[65%]">
            <div className="w-2 h-2 bg-panindra-gold rounded-full shadow-[0_0_10px_#D4AF37] animate-pulse delay-200" />
            <span className="absolute mt-3 text-[10px] text-panindra-dim whitespace-nowrap -translate-x-1/2">Sulawesi: Pinisi</span>
         </div>

         <div className="absolute top-[75%] left-[85%]">
            <div className="w-2 h-2 bg-panindra-gold rounded-full shadow-[0_0_10px_#D4AF37] animate-pulse delay-300" />
            <span className="absolute mt-3 text-[10px] text-panindra-dim whitespace-nowrap -translate-x-1/2">Papua: Noken</span>
         </div>

         <div className="absolute bottom-6 right-6 font-mono text-[10px] text-panindra-gold uppercase tracking-widest bg-panindra-dark/50 border border-panindra-gold/20 px-3 py-1 rounded-full backdrop-blur-md">
            Mode Interaktif [Coming Soon]
         </div>
      </div>
    </div>
  </section>
);

const TeamSection = () => (
    <footer className="py-16 bg-panindra-dark border-t border-panindra-border flex flex-col items-center">
        <img src={AssetLogo} alt="Panindra" className="w-12 h-12 blend-asset-gold mb-8 opacity-50 hover:opacity-100 transition-opacity" />
        
        <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="text-[11px] font-mono text-panindra-dim uppercase tracking-[3px] flex flex-wrap justify-center gap-4 md:gap-10">
                <span>PROPOSAL EKSISTENSI BUDAYA</span>
                <span className="hidden md:inline text-panindra-gold">•</span>
                <span>PLATFORM AI TERINTEGRASI</span>
                <span className="hidden md:inline text-panindra-gold">•</span>
                <span>PANINDRA NUSANTARA &copy; 2026</span>
            </div>
            
            <div className="mt-8 text-[10px] text-panindra-dim italic">
                Pelestarian Identitas Melalui Inovasi Digital
            </div>
        </div>
    </footer>
)

const ImpactSection = () => {
  const stats = [
    { label: "Nilai Jual", value: "3x", description: "Produk UMKM dengan elemen budaya digital meningkat nilai jualnya." },
    { label: "Kerja Kreatif", value: "100", description: "Target penciptaan peluang kerja baru di sektor ekonomi kreatif." },
    { label: "Pemberdayaan", value: "300+", description: "Mendapatkan akses ke tools digital dan pasar yang lebih luas." },
  ];

  return (
    <section className="py-24 px-6 bg-panindra-surface border-y border-panindra-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="section-title">Dampak Strategis</h2>
          <p className="section-subtitle">Penciptaan nilai ekonomi baru melalui integrasi kecerdasan digital.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 px-1 bg-panindra-border overflow-hidden rounded-sm">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center bg-panindra-dark p-12 text-center group hover:bg-panindra-surface transition-colors">
              <span className="text-7xl font-serif font-bold text-panindra-gold mb-6 italic gold-glow">{stat.value}</span>
              <h4 className="text-xs font-bold mb-3 uppercase tracking-[3px] text-panindra-gold">{stat.label}</h4>
              <p className="text-xs text-panindra-dim max-w-xs leading-relaxed italic">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="antialiased scroll-smooth selection:bg-panindra-gold selection:text-panindra-dark">
      <Navbar />
      <main>
        <Hero />
        <FilosofiSection />
        <ImpactSection />
        <RakaLibrary />
        <CiptaStudio />
        <MapBudaya />
      </main>
      <TeamSection />
      
      {/* Scroll to Top Trigger */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-panindra-gold rounded-full flex items-center justify-center text-panindra-dark shadow-xl hover:scale-110 active:scale-95 transition-all z-40"
      >
        <ChevronRight className="-rotate-90" />
      </button>
    </div>
  );
}
