import React, { useState } from 'react';
import { LostFoundItem, Campus } from '../types';
import { AlertTriangle, Search, Plus, MapPin, Phone, HelpCircle, CheckCircle } from 'lucide-react';

interface LostAndFoundProps {
  lostFoundList: LostFoundItem[];
  currentUser: any;
  onAddItem: (type: 'lost' | 'found', itemName: string, description: string, location: string, contactInfo: string, image?: string) => void;
  onResolveItem: (itemId: string) => void;
}

export default function LostAndFound({
  lostFoundList,
  currentUser,
  onAddItem,
  onResolveItem,
}: LostAndFoundProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'lost' | 'found'>('all');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Form states
  const [type, setType] = useState<'lost' | 'found'>('lost');
  const [itemName, setItemName] = useState('');
  const [desc, setDesc] = useState('');
  const [location, setLocation] = useState('');
  const [contact, setContact] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim() || !location.trim() || !contact.trim()) return;

    onAddItem(type, itemName, desc, location, contact, image || undefined);

    // Reset
    setItemName('');
    setDesc('');
    setLocation('');
    setContact('');
    setImage('');
    setShowForm(false);
  };

  const filteredItems = lostFoundList.filter(item => {
    const matchesTab = activeTab === 'all' || item.type === activeTab;
    const matchesSearch =
      item.itemName.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase()) ||
      item.reporterCampus.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6" id="lost-and-found-board">
      
      {/* Informative Help Card */}
      <div className="bg-gradient-to-r from-red-900 to-amber-700 p-5 rounded-xl text-white shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            🔍 Multi-Campus Lost & Found
          </h2>
          <p className="text-xs text-red-50 mt-1 max-w-xl">
            Did you misplace a calculator, uniform, or document binder? Filter items posted by classmates on your campus or report a found object to make returning it simple.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-white hover:bg-amber-100 text-red-900 px-4 py-2 rounded-lg text-xs font-black shadow-md transition-all shrink-0 cursor-pointer"
        >
          {showForm ? 'Listings' : 'Report Item'}
        </button>
      </div>

      {showForm ? (
        /* Form Card */
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 max-w-lg mx-auto animate-scale-up">
          <h3 className="font-bold text-slate-800 text-sm mb-4 border-b border-slate-100 pb-2 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Report Lost or Found Belonging
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Type selection */}
            <div>
              <label className="block text-slate-700 font-bold mb-1">Observation State:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setType('lost')}
                  className={`py-2 rounded-lg border text-center font-bold tracking-wide transition-all ${
                    type === 'lost'
                      ? 'bg-red-50 border-red-500 text-red-700'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  🔴 I Lost Something
                </button>
                <button
                  type="button"
                  onClick={() => setType('found')}
                  className={`py-2 rounded-lg border text-center font-bold tracking-wide transition-all ${
                    type === 'found'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  🟢 I Found Something
                </button>
              </div>
            </div>

            {/* Inputs */}
            <div>
              <label className="block text-slate-700 font-bold mb-1">Item Title / Specific Name:</label>
              <input
                type="text"
                placeholder="e.g. Blue Casio fx-991EX Calculator with sticker"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Finer Description & Details</label>
              <textarea
                placeholder="Describe key hallmarks (case serials, cash cards, colors, condition)..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={2}
                className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Physical Coordinates / Location:</label>
                <input
                  type="text"
                  placeholder="e.g. Science Hall room 20"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">Owner Contact Details:</label>
                <input
                  type="text"
                  placeholder="e.g. 0912-341-2451 or direct mail"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Snap photo Reference (Optional URL):</label>
              <input
                type="text"
                placeholder="Paste reference jpeg/png URL if available..."
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded p-2 focus:outline-none focus:ring-1 focus:ring-red-700"
              />
            </div>

            <div className="flex justify-end gap-2 text-xs font-semibold pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-red-800 to-red-900 text-white rounded hover:from-red-900 duration-200"
              >
                Publish report alert
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Listings Screen */
        <div className="space-y-4">
          
          {/* Controls bar */}
          <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Filter Tabs */}
            <div className="flex bg-slate-150 p-1 rounded-lg">
              {(['all', 'lost', 'found'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold capitalize transition-colors ${
                    activeTab === tab
                      ? 'bg-red-800 text-white'
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Keyword search filter */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search lost items..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 w-full focus:outline-none focus:ring-1 focus:ring-red-700 text-slate-700"
              />
            </div>
          </div>

          {/* Grid list items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.length === 0 ? (
              <div className="col-span-full border border-slate-100 rounded-xl bg-white p-8 text-center">
                <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <h4 className="text-sm font-semibold text-slate-700">No misplaced belongings fit this search</h4>
                <p className="text-xs text-slate-400 mt-1">Check back later or snap coordinates to report a found belonging!</p>
              </div>
            ) : (
              filteredItems.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl shadow-xs border border-slate-100 overflow-hidden flex flex-col transition-all duration-300 h-full ${
                    item.status === 'resolved' ? 'opacity-65 grayscale-[30%]' : 'hover:shadow-md hover:-translate-y-0.5'
                  }`}
                >
                  {/* Status header indicator */}
                  <div className={`px-4 py-2 text-[10px] font-bold tracking-widest uppercase flex items-center justify-between ${
                    item.type === 'lost'
                      ? 'bg-red-50 text-red-900 border-b border-red-100'
                      : 'bg-emerald-50 text-emerald-900 border-b border-emerald-100'
                  }`}>
                    <span className="flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${item.type === 'lost' ? 'bg-red-650 animate-pulse' : 'bg-emerald-600'}`} />
                      State: {item.type.toUpperCase()}
                    </span>
                    <span className="font-mono bg-white/60 px-1.5 py-0.5 rounded text-[9px]">📍 {item.reporterCampus.split(' ')[0]}</span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-extrabold text-slate-800 text-sm leading-tight">
                          {item.itemName}
                        </h4>
                        
                        {item.status === 'resolved' && (
                          <span className="bg-emerald-100 text-emerald-900 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 whitespace-nowrap shrink-0 border border-emerald-350">
                            Returned ✓
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed whitespace-pre-wrap">{item.description}</p>
                      
                      {/* Optional Photo */}
                      {item.image && (
                        <div className="rounded-xl overflow-hidden max-h-40 w-full bg-slate-50 border border-slate-100 mt-2">
                          <img
                            src={item.image}
                            alt="Lost item reference"
                            className="w-full h-full object-cover image-zoom-hover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 text-[11px] text-slate-600 border-t border-slate-100 pt-3">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-450" />
                        <span>Found near: <strong className="text-slate-800 font-extrabold">{item.location}</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-455" />
                        <span>Owner contact: <strong className="text-slate-800 font-extrabold">{item.contactInfo}</strong></span>
                      </div>
                      <div className="text-[10px] text-slate-400 italic">Reported by: {item.reporterName} on May 2026</div>

                      {/* Resolver block (Only available for reporter) or Admins */}
                      {item.status === 'unresolved' && (
                        <button
                          onClick={() => {
                            if (confirm(`Mark "${item.itemName}" as returned to owner?`)) {
                              onResolveItem(item.id);
                            }
                          }}
                          className="w-full mt-2 bg-slate-55 hover:bg-emerald-50 hover:text-emerald-900 text-[11px] text-slate-705 py-2 border border-slate-200 hover:border-emerald-305 rounded-xl font-bold cursor-pointer transition-colors duration-200"
                        >
                          Mark as Returned ✓
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
