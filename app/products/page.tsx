

 "use client";
import React, { useMemo, useState } from 'react';
import type { ChangeEvent, FC, KeyboardEvent, MouseEvent } from 'react';
import {
  ShoppingBag, Star, Heart, ArrowLeft, Check,
  Search, X, Plus, Minus, SlidersHorizontal, Calendar, Sparkles
} from 'lucide-react';


// Files inside /public should be referenced by URL, not imported.
const Birthstone = "/ProductsImg/Stones/BithStone.png";
const Healing = "/ProductsImg/Stones/Healing-crystals.png";
const Rudraksha = "/ProductsImg/Stones/Rudraksha.png";
const Gemstone = "/ProductsImg/Stones/Gemstone-rings-pendants.png";
const Navratna = "/ProductsImg/Stones/Navratna.png";


// --- Types ---
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  discount?: string;
  description: string;
  image: string;
  details: string[];
  stock: number;
  createdAt: string;
}

interface CartItem extends Product {
  qty: number;
}

// --- Mock Data (Keeping your PRODUCTS array) ---
const PRODUCTS: Product[] = [
    { id: 1, name: 'Birthstones', category: 'Stones', price: 200, oldPrice: 250, rating: 4.5, reviews: 15, discount: '20% OFF', description: 'Birthstones are gemstones associated with each month, believed to bring luck.', image: Birthstone, details: ['Natural Sourcing', 'Certificate included'], stock: 12, createdAt: '2023-12-01' },
    { id: 2, name: 'Navratna Masterpiece', category: 'Combo', price: 299, oldPrice: 360, rating: 4.4, reviews: 22, discount: '20% OFF', description: 'Sacred combination of nine gemstones representing nine planets.', image: Navratna, details: ['9-Stone Alignment', 'Premium Polish'], stock: 5, createdAt: '2024-01-15' },
    { id: 3, name: 'Healing Crystal Set', category: 'Crystals', price: 299, oldPrice: 500, rating: 3.5, reviews: 20, discount: '40% OFF', description: 'Believed to carry spiritual vibrations to balance mind and body.', image: Healing, details: ['Cleansed & Charged', 'Suede Pouch'], stock: 8, createdAt: '2024-02-20' },
    { id: 4, name: 'Rudraksha Beads', category: 'Sacred', price: 300, oldPrice: 420, rating: 3.2, reviews: 12, discount: '30% OFF', description: 'Seeds associated with Lord Shiva for spiritual protection.', image: Rudraksha, details: ['Authentic Himalayan', 'Blessed by Priests'], stock: 15, createdAt: '2023-11-10' },
    { id: 5, name: 'Elite Gemstone Necklace', category: 'Jewelry', price: 399, oldPrice: 610, rating: 3.0, reviews: 25, discount: '35% OFF', description: 'Exquisite rings featuring astrological gemstones.', image: Gemstone, details: ['Sterling Silver', 'Anti-Tarnish'], stock: 3, createdAt: '2024-03-01' }
];

// --- Styled Sub-Components ---

const ProductCard: FC<{ 
  product: Product; 
  onView: (p: Product) => void; 
  onAdd: (p: Product) => void;
  wishlist: number[];
  onWishlist: (id: number) => void;
}> = ({ product, onView, onAdd, wishlist, onWishlist }) => {
  return (
    <div className="group relative flex flex-col rounded-[2.5rem] overflow-hidden border border-purple-500/20 bg-linear-to-b from-purple-900/40 to-[#1e1130] backdrop-blur-md transition-all duration-500 hover:border-purple-400/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]">
      
      {/* Image Section */}
      <div
        className="relative aspect-[4/5] overflow-hidden cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label={`View ${product.name} details`}
        onClick={() => onView(product)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onView(product);
          }
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e1130] via-transparent to-transparent opacity-60" />
        
        <div className="absolute top-5 left-5 flex flex-col gap-2">
          <span className="bg-purple-600/80 backdrop-blur-md text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg">
            Rare Find
          </span>
          {product.discount && (
            <span className="bg-fuchsia-500 text-white px-3 py-1 rounded-full text-[10px] font-black shadow-lg animate-pulse">
              {product.discount}
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label={wishlist.includes(product.id) ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlist.includes(product.id)}
          onClick={(e) => { e.stopPropagation(); onWishlist(product.id); }}
          className="absolute top-5 right-5 p-3 bg-white/10 backdrop-blur-xl rounded-full text-white hover:bg-fuchsia-500 hover:scale-110 transition-all border border-white/20"
        >
          <Heart size={18} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
        </button>
        
        <div className="absolute inset-x-6 bottom-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onAdd(product); }}
            className="w-full bg-white text-purple-950 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-fuchsia-50 transition-colors cursor-pointer"
          >
            Add to Bag
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-7">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-[10px] font-bold text-fuchsia-400 uppercase tracking-widest mb-1 block">{product.category}</span>
            <h3 className="font-serif text-xl text-white tracking-tight group-hover:text-fuchsia-200 transition-colors">{product.name}</h3>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-white">${product.price}</p>
            {product.oldPrice && <p className="text-xs text-purple-300/50 line-through">${product.oldPrice}</p>}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex text-fuchsia-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className="drop-shadow-[0_0_5px_rgba(232,121,249,0.5)]" />
            ))}
          </div>
          <span className="text-[10px] font-bold text-purple-200/70">{product.rating} ({product.reviews})</span>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [view, setView] = useState<'grid' | 'detail'>('grid');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [priceRange, setPriceRange] = useState<number>(500);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  const filteredItems = useMemo(() => {
    const result = PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesPrice = p.price <= priceRange;
      const normalizedQuery = searchQuery.trim().toLowerCase();
      const matchesSearch =
        normalizedQuery.length === 0 ||
        [p.name, p.category, p.description, ...p.details]
          .some(value => value.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesPrice && matchesSearch;
    });

    return result.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
    });
  }, [activeCategory, priceRange, searchQuery, sortBy]);

  const addToCart = (product: Product, qty: number = 1) => {
    if (product.stock < 1 || qty < 1) return;

    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: Math.min(item.stock, item.qty + qty) }
            : item
        );
      }
      return [...prev, { ...product, qty: Math.min(product.stock, qty) }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: number, change: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.id !== id) return item;
          const nextQty = Math.min(item.stock, item.qty + change);
          return { ...item, qty: nextQty };
        })
        .filter(item => item.qty > 0)
    );
  };

  const toggleWishlist = (id: number) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#12081f] text-white selection:bg-fuchsia-500/30 overflow-x-hidden font-poppins mt-10">
      
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-900/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative max-w-7xl mx-auto px-6 py-16">
        
        {view === 'grid' ? (
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Sidebar Filter */}
            <aside className="lg:w-80 shrink-0">
              <div className="sticky top-20 space-y-10">
                <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-2xl">
                    <div className="flex items-center gap-3 text-fuchsia-400 mb-8">
                        <SlidersHorizontal size={20} />
                        <span className="text-xs font-black uppercase tracking-[0.3em]">The Oracle Filter</span>
                    </div>

                    {/* Categories */}
                    <div className="space-y-6">
                        <h4 className="text-[10px] font-bold text-white uppercase tracking-widest">Sacred Collections</h4>
                        <div className="flex flex-col gap-2">
                            {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`text-left py-3 px-5 rounded-2xl text-sm transition-all flex justify-between items-center group ${
                                activeCategory === cat 
                                    ? 'bg-fuchsia-600 text-white shadow-[0_0_20px_rgba(192,38,211,0.4)]' 
                                    : 'text-purple-200/60 hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                {cat}
                                {activeCategory === cat && <Sparkles size={14} className="animate-pulse" />}
                            </button>
                            ))}
                        </div>
                    </div>

                    {/* Price Filter */}
                    <div className="pt-10 mt-10 border-t border-white/10">
                        <div className="flex justify-between items-center mb-6">
                            <h4 className="text-[10px] font-bold text-white uppercase tracking-widest">Energy Value</h4>
                            <span className="text-sm font-bold text-fuchsia-400">${priceRange}</span>
                        </div>
                        <input 
                            type="range" min="100" max="500" step="10"
                            value={priceRange}
                            onChange={(e) => setPriceRange(Number(e.target.value))}
                            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
                        />
                    </div>
                </div>

                {/* Expert Box */}
                <div className="relative p-8 rounded-[2.5rem] bg-linear-to-br from-fuchsia-600 to-purple-800 overflow-hidden group">
                    <div className="absolute -right-4 -top-4 opacity-20 group-hover:scale-110 transition-transform">
                        <Sparkles size={100} />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest mb-3 text-white/80">Astral Guidance</p>
                    <p className="text-lg font-serif italic mb-6 leading-tight">Seek the stone that resonates with your frequency."</p>
                    <button className="w-full py-4 bg-white text-purple-900 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] transition-transform cursor-pointer">
                        Consult the Mystic
                    </button>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              <div className="mb-10 space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                  <div>
                    <div className="flex items-center gap-3 text-fuchsia-500 mb-4">
                      <div className="h-px w-8 bg-fuchsia-500"></div>
                      <span className="text-[10px] font-black uppercase tracking-[0.4em]">Celestial Archives</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-serif font-medium tracking-tight">
                      Our <span className="italic text-fuchsia-400">Products</span>
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl px-5 py-4 min-w-[17.5rem] focus-within:border-fuchsia-500/50 transition-all backdrop-blur-xl">
                      <Search size={20} className="text-white" />
                      <input 
                        type="text" placeholder="Search the vault..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent border-none text-sm focus:ring-0 ml-4 w-full placeholder:text-white text-white outline-none" 
                      />
                    </div>
                    
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-xl">
                      <Calendar size={18} className="text-white mr-4" />
                      <select 
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest')}
                        className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer text-white"
                      >
                        <option value="newest" className="bg-[#1e1130]">Newest Alignment</option>
                        <option value="oldest" className="bg-[#1e1130]">Ancient Wisdom</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid */}
              {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
                  {filteredItems.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onView={(p) => { setSelectedProduct(p); setView('detail'); window.scrollTo(0,0); }}
                      onAdd={addToCart}
                      wishlist={wishlist}
                      onWishlist={toggleWishlist}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-32 text-center bg-white/5 rounded-[3rem] border border-dashed border-white/10">
                  <Sparkles size={64} className="mx-auto text-purple-500/20 mb-6" />
                  <h3 className="text-2xl font-serif mb-2">The stars are silent</h3>
                  <p className="text-purple-300/40 mb-8">No treasures match your current search.</p>
                  <button onClick={() => { setActiveCategory('All'); setPriceRange(500); setSearchQuery(''); }} className="text-fuchsia-400 font-bold uppercase text-xs tracking-widest border-b border-fuchsia-400 pb-1 hover:text-white hover:border-white transition-all">Reset Search</button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Detail View Refactor */
          <div className="animate-in fade-in zoom-in-95 duration-700">
            <button 
              onClick={() => setView('grid')}
              className="group flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-white hover:text-fuchsia-400 transition-colors mb-16"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-2 transition-transform cursor-pointer" /> Return to Vault
            </button>

            {selectedProduct && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                <div className="relative group">
                    <div className="absolute -inset-4 bg-fuchsia-500/20 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative aspect-square rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl">
                        <img src={selectedProduct.image} alt={selectedProduct.name} className="absolute inset-0 h-full w-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000" />
                    </div>
                </div>

                <div className="flex flex-col pt-6">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="bg-fuchsia-500/10 text-fuchsia-400 text-[10px] font-black uppercase tracking-[0.2em] px-5 py-2 rounded-full border border-fuchsia-500/20">
                      Ethically Manifested
                    </span>
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest">Ref: {selectedProduct.id}LMN</span>
                  </div>

                  <h1 className="text-3xl md:text-3xl font-serif font-bold text-white mb-6 leading-tight">
                    {selectedProduct.name}
                  </h1>

                  <div className="flex items-center gap-8 mb-12">
                    <div className="text-3xl font-bold text-white">${selectedProduct.price}</div>
                    {selectedProduct.oldPrice && <span className="text-xl text-white line-through">${selectedProduct.oldPrice}</span>}
                  </div>

                  <p className="text-base text-purple-200/60 leading-relaxed mb-12 font-light">
                    {selectedProduct.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                    {selectedProduct.details.map((d, i) => (
                      <div key={i} className="flex items-center gap-4 p-5 bg-white/5 rounded-3xl border border-white/10 hover:border-fuchsia-500/50 transition-colors">
                        <div className="p-2 bg-fuchsia-500/20 rounded-xl text-fuchsia-400"><Check size={18} /></div>
                        <span className="text-sm font-bold text-purple-100">{d}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6">
                    <button
                      type="button"
                      onClick={() => addToCart(selectedProduct)}
                      className="flex-[2] bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white py-4 px-8 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-[0_10px_40px_rgba(192,38,211,0.3)] hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-4 cursor-pointer"
                    >
                      <ShoppingBag size={20} /> Buy Now
                    </button>
                    <button
                      type="button"
                      aria-pressed={wishlist.includes(selectedProduct.id)}
                      onClick={() => toggleWishlist(selectedProduct.id)}
                      className="flex-1 border-2 border-white/10 px-4 py-4 rounded-[2rem] font-bold text-white hover:bg-white/5 transition-all cursor-pointer"
                    >
                      {wishlist.includes(selectedProduct.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Cart Drawer - Mystical Refactor */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[200]" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <button
            type="button"
            aria-label="Close shopping cart"
            className="absolute inset-0 bg-[#0a0510]/80 backdrop-blur-xl cursor-default"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-lg bg-[#1e1130] border-l border-white/10 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] flex flex-col animate-in slide-in-from-right duration-500">
            <div className="p-10 border-b border-white/5 flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-serif font-bold">Your Selection</h3>
                <p className="text-[10px] text-fuchsia-400 font-black uppercase tracking-[0.3em] mt-2">The Final Manifestation</p>
              </div>
              <button type="button" onClick={() => setIsCartOpen(false)} className="p-4 hover:bg-white/5 rounded-full text-white/50 hover:text-white transition-colors">
                <X size={32} strokeWidth={1} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-10 space-y-10">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mb-8 border border-white/10">
                    <ShoppingBag size={48} className="text-purple-300/20" />
                  </div>
                  <p className="text-xl text-purple-200/40">The bag is currently empty</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-8 group">
                    <div className="relative w-28 h-36 rounded-3xl overflow-hidden bg-white/5 shrink-0 border border-white/10">
                      <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-white text-xl">{item.name}</h4>
                          <p className="text-[10px] text-fuchsia-400 font-bold uppercase tracking-widest mt-1">{item.category}</p>
                        </div>
                        <button type="button" aria-label={`Remove ${item.name} from cart`} onClick={() => removeFromCart(item.id)} className="text-white/20 hover:text-fuchsia-500"><X size={20}/></button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center bg-white/5 rounded-xl p-1 border border-white/10">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.name} quantity`}
                              onClick={() => updateCartQuantity(item.id, -1)}
                              className="p-2 hover:text-fuchsia-400 disabled:opacity-30"
                              disabled={item.qty <= 1}
                            ><Minus size={14}/></button>
                            <span className="px-4 font-bold">{item.qty}</span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.name} quantity`}
                              onClick={() => updateCartQuantity(item.id, 1)}
                              className="p-2 hover:text-fuchsia-400 disabled:opacity-30"
                              disabled={item.qty >= item.stock}
                            ><Plus size={14}/></button>
                        </div>
                        <span className="text-xl font-bold">${item.price * item.qty}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-10 border-t border-white/5 bg-black/20">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-2xl font-serif">Total Energy</span>
                  <span className="text-3xl font-bold text-fuchsia-400">${cart.reduce((s, i) => s + (i.price * i.qty), 0)}</span>
                </div>
                <button className="w-full bg-white text-purple-950 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl hover:bg-fuchsia-50 transition-colors cursor-pointer">
                  Manifest Acquisition
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}