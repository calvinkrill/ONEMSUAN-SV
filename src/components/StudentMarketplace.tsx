import React, { useState } from 'react';
import { MarketItem, Campus } from '../types';
import { ShoppingCart, Search, Plus, MessageSquare, AlertCircle, Phone, Tag } from 'lucide-react';

interface StudentMarketplaceProps {
  marketItems: MarketItem[];
  currentUser: any;
  onAddItem: (title: string, description: string, price: number, category: any, condition: any, contact: string, image?: string) => void;
  onToggleSold: (itemId: string) => void;
  onInitiateChat: (sellerId: string) => void; // Transfers view to Chat screen with seller selected
}

export default function StudentMarketplace({
  marketItems,
  currentUser,
  onAddItem,
  onToggleSold,
  onInitiateChat,
}: StudentMarketplaceProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'books' | 'supplies' | 'gadgets' | 'clothing' | 'food' | 'other'>('all');
  const [showSellForm, setShowSellForm] = useState(false);
  const [selectedCampusFilter, setSelectedCampusFilter] = useState<string>('all');

  // Form states
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<'books' | 'supplies' | 'gadgets' | 'clothing' | 'food' | 'other'>('books');
  const [condition, setCondition] = useState<'new' | 'like-new' | 'used'>('new');
  const [contact, setContact] = useState('');
  const [image, setImage] = useState('');

  const handleSubmitListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price || !contact.trim()) return;

    onAddItem(title, desc, Number(price), category, condition, contact, image || undefined);

    // Reset
    setTitle('');
    setDesc('');
    setPrice('');
    setCategory('books');
    setCondition('new');
    setContact('');
    setImage('');
    setShowSellForm(false);
  };

  const filteredItems = marketItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    
    // Nearby / Campus filter check
    let matchesCampus = true;
    if (selectedCampusFilter === 'mine') {
      matchesCampus = item.sellerCampus === currentUser.campus;
    } else if (selectedCampusFilter !== 'all') {
      matchesCampus = item.sellerCampus.toLowerCase().includes(selectedCampusFilter.toLowerCase());
    }

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.sellerCampus.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesCampus && matchesSearch;
  });

  return (
    <div className="space-y-6" id="student-marketplace-workspace">
      
      {/* Intro visual banner */}
      <div className="bg-gradient-to-r from-red-900 to-amber-700 p-6 rounded-xl text-white shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-amber-300" />
            MSUan Student Marketplace
          </h2>
          <p className="text-xs text-amber-50 mt-1 max-w-xl">
            A safe space to buy, sell, or trade student-related items, SASE reviews, books, drawing materials, and uniforms. Transact securely near campus administrative gates!
          </p>
        </div>

        <button
          onClick={() => setShowSellForm(!showSellForm)}
          className="bg-white hover:bg-amber-100 text-red-950 px-4 py-2 rounded-lg text-xs font-black shadow-md transition-transform shrink-0 cursor-pointer self-start md:self-center"
        >
          {showSellForm ? 'Browse Catalog' : 'Sell an Item'}
        </button>
      </div>

      {showSellForm ? (
        /* Create Listing Form */
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 max-w-md mx-auto animate-scale-up">
          <h3 className="font-extrabold text-slate-800 text-sm mb-4 border-b border-slate-100 pb-2 flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-amber-500" />
            Post Item for Sale / Trade
          </h3>
          <form onSubmit={handleSubmitListing} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-bold mb-1">Item Title:</label>
              <input
                type="text"
                placeholder="e.g. SASE Practice Booklet with Complete Solutions"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Description & Hallmarks:</label>
              <textarea
                placeholder="State any markings, chapters included, textbook edition, or food quantity..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={2}
                className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Price (₱ Pesos):</label>
                <input
                  type="number"
                  placeholder="e.g. 150"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">Condition:</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700"
                >
                  <option value="new">Brand New</option>
                  <option value="like-new">Like New (Mint)</option>
                  <option value="used">Used / Good condition</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Category:</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-700"
                >
                  <option value="books">SASE / Textbooks</option>
                  <option value="supplies">School Uniform & Supplies</option>
                  <option value="gadgets">Calculators & Tech</option>
                  <option value="clothing">Campus Shirts / Clothes</option>
                  <option value="food">Local Cottages Food / Bakeries</option>
                  <option value="other">Other listings</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">Mobile Contact No:</label>
                <input
                  type="text"
                  placeholder="e.g. 0912-320-4102"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Mascot / Reference Image (URL):</label>
              <input
                type="text"
                placeholder="Paste reference photo URL starting with http..."
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
              />
            </div>

            <div className="flex justify-end gap-2 text-xs font-semibold pt-2">
              <button
                type="button"
                onClick={() => setShowSellForm(false)}
                className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded"
              >
                Dismiss
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-red-800 to-red-900 text-white rounded hover:from-red-900 duration-200"
              >
                Publish Listing
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Listings Screens */
        <div className="space-y-4">
          {/* Controls toolbar */}
          <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Horizontal Categories */}
            <div className="flex flex-wrap gap-2 text-xs">
              {([
                { id: 'all', label: 'All Items' },
                { id: 'books', label: 'Books' },
                { id: 'supplies', label: 'Supplies' },
                { id: 'gadgets', label: 'Gadg & Calculators' },
                { id: 'clothing', label: 'Shirts' },
                { id: 'food', label: 'Food & Snacking' },
              ] as const).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-red-800 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Campus and Nearby Filters */}
            <div className="flex items-center gap-2 text-xs">
              <span className="font-extrabold text-slate-500 shrink-0">Radius Filter:</span>
              <select
                value={selectedCampusFilter}
                onChange={(e) => setSelectedCampusFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-700 font-bold py-1.5 px-2.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-red-800 cursor-pointer"
              >
                <option value="all">🌐 System-Wide (13 Campuses)</option>
                <option value="mine">📍 My Peer Campus (Nearby)</option>
                <option value="Main Campus">🏛️ Marawi Main</option>
                <option value="Iligan">🔬 MSU-IIT</option>
                <option value="General Santos">🐟 General Santos</option>
                <option value="Naawan">🐚 Naawan</option>
                <option value="Sulu">🌴 Sulu Archipelago</option>
              </select>
            </div>

            {/* Keyword search input */}
            <div className="relative w-full lg:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search catalog products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 w-full focus:outline-none focus:ring-1 focus:ring-red-700 text-slate-700"
              />
            </div>
          </div>

          {/* Grid display products */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.length === 0 ? (
              <div className="col-span-full card-3d rounded-2xl bg-white p-10 text-center flex flex-col items-center justify-center">
                <AlertCircle className="w-12 h-12 text-slate-300 mb-2" />
                <h4 className="text-sm font-bold text-slate-700">No active listings fit this category</h4>
                <p className="text-xs text-slate-400 mt-1">Refine your search parameter keywords or publish your first product!</p>
              </div>
            ) : (
              filteredItems.map((item) => {
                const isMyListing = item.sellerId === currentUser.id;
                
                return (
                  <div
                    key={item.id}
                    className={`card-3d rounded-2xl overflow-hidden flex flex-col justify-between ${
                      item.status === 'sold' ? 'opacity-65 grayscale-[20%]' : ''
                    }`}
                    id={`market-card-${item.id}`}
                  >
                    <div>
                      {/* Product image with pricing badge */}
                      <div className="relative h-44 bg-slate-100 overflow-hidden group">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover image-zoom-hover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-3 left-3 bg-[#800000] border border-amber-400/50 text-white text-xs font-mono font-bold px-2.5 py-1 rounded-lg shadow-md z-10">
                          ₱{item.price.toFixed(0)}
                        </span>
                        
                        <span className="absolute top-3 right-3 bg-amber-100 text-amber-900 border border-amber-305 text-[10px] uppercase font-bold tracking-wide px-2 py-0.5 rounded-full z-10">
                          {item.condition}
                        </span>

                        {item.status === 'sold' && (
                          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center font-black text-rose-500 uppercase tracking-widest text-xs z-10">
                            Sold Out
                          </div>
                        )}
                      </div>

                      {/* Info body */}
                      <div className="p-4 space-y-2.5">
                        <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                          <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-650">📁 {item.category}</span>
                          <span className="bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded font-extrabold">{item.sellerCampus.split(' ')[0]}</span>
                        </div>
                        <h4 className="font-extrabold text-slate-800 text-sm leading-snug truncate" title={item.title}>
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed h-8">{item.description}</p>
                      </div>
                    </div>

                    {/* Footer interactions / chat trigger or Mark Sold */}
                    <div className="p-4 bg-slate-50/80 border-t border-slate-150/50 space-y-3">
                      <div className="text-[11px] text-slate-600 flex flex-wrap items-center justify-between gap-1.5 font-medium">
                        <span>Seller: <strong className="text-slate-800 font-extrabold">{item.sellerName}</strong></span>
                        <span className="text-slate-500 flex items-center gap-1 font-mono">
                          <Phone className="w-3 h-3 text-slate-400" />
                          {item.contact}
                        </span>
                      </div>

                      {isMyListing ? (
                        <button
                          onClick={() => onToggleSold(item.id)}
                          className={`w-full py-2 rounded-xl text-xs font-bold border cursor-pointer transition-all duration-200 ${
                            item.status === 'sold'
                              ? 'bg-slate-205 text-slate-700 border-slate-300 hover:bg-slate-300'
                              : 'bg-emerald-50 border-emerald-250 text-emerald-800 hover:bg-emerald-100'
                          }`}
                        >
                          {item.status === 'sold' ? 'Reactivate Listing 🟢' : 'Mark as Sold ✓'}
                        </button>
                      ) : (
                        item.status === 'available' && (
                          <button
                            onClick={() => onInitiateChat(item.sellerId)}
                            className="btn-3d-primary w-full py-2 bg-gradient-to-r from-red-850 via-red-900 to-rose-950 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer leading-none"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-amber-300 fill-current" />
                            <span>Contact Seller via DM</span>
                          </button>
                        )
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
