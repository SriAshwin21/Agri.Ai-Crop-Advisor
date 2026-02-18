
import React, { useState, useEffect } from 'react';
import { ICONS, STRINGS } from '../constants';
import { Language, MarketPrice } from '../types';

const MOCK_PRICES: MarketPrice[] = [
  // Vegetables (15)
  { id: 'v1', name: 'Tomato', emoji: '🍅', price: 45, unit: 'kg', change: 2.5, category: 'vegetable' },
  { id: 'v2', name: 'Onion', emoji: '🧅', price: 32, unit: 'kg', change: -1.2, category: 'vegetable' },
  { id: 'v3', name: 'Potato', emoji: '🥔', price: 28, unit: 'kg', change: 0, category: 'vegetable' },
  { id: 'v4', name: 'Carrot', emoji: '🥕', price: 50, unit: 'kg', change: 0.8, category: 'vegetable' },
  { id: 'v5', name: 'Cabbage', emoji: '🥬', price: 20, unit: 'kg', change: -5.0, category: 'vegetable' },
  { id: 'v6', name: 'Chilli', emoji: '🌶️', price: 150, unit: 'kg', change: 8.2, category: 'vegetable' },
  { id: 'v7', name: 'Eggplant', emoji: '🍆', price: 35, unit: 'kg', change: 1.5, category: 'vegetable' },
  { id: 'v8', name: 'Broccoli', emoji: '🥦', price: 80, unit: 'piece', change: -2.1, category: 'vegetable' },
  { id: 'v9', name: 'Cucumber', emoji: '🥒', price: 25, unit: 'kg', change: 0, category: 'vegetable' },
  { id: 'v10', name: 'Garlic', emoji: '🧄', price: 220, unit: 'kg', change: 15.0, category: 'vegetable' },
  { id: 'v11', name: 'Ginger', emoji: '🫚', price: 180, unit: 'kg', change: -4.5, category: 'vegetable' },
  { id: 'v12', name: 'Bell Pepper', emoji: '🫑', price: 120, unit: 'kg', change: 1.2, category: 'vegetable' },
  { id: 'v13', name: 'Corn', emoji: '🌽', price: 30, unit: 'piece', change: 2.0, category: 'vegetable' },
  { id: 'v14', name: 'Sweet Potato', emoji: '🍠', price: 40, unit: 'kg', change: -0.8, category: 'vegetable' },
  { id: 'v15', name: 'Pumpkin', emoji: '🎃', price: 25, unit: 'kg', change: 0.5, category: 'vegetable' },

  // Fruits (15)
  { id: 'f1', name: 'Apple', emoji: '🍎', price: 180, unit: 'kg', change: 4.8, category: 'fruit' },
  { id: 'f2', name: 'Banana', emoji: '🍌', price: 60, unit: 'dozen', change: -0.5, category: 'fruit' },
  { id: 'f3', name: 'Mango', emoji: '🥭', price: 120, unit: 'kg', change: 12.0, category: 'fruit' },
  { id: 'f4', name: 'Grapes', emoji: '🍇', price: 90, unit: 'kg', change: -3.5, category: 'fruit' },
  { id: 'f5', name: 'Orange', emoji: '🍊', price: 100, unit: 'kg', change: 2.2, category: 'fruit' },
  { id: 'f6', name: 'Watermelon', emoji: '🍉', price: 30, unit: 'kg', change: 5.5, category: 'fruit' },
  { id: 'f7', name: 'Strawberry', emoji: '🍓', price: 250, unit: 'box', change: -8.0, category: 'fruit' },
  { id: 'f8', name: 'Pineapple', emoji: '🍍', price: 70, unit: 'piece', change: 0, category: 'fruit' },
  { id: 'f9', name: 'Cherries', emoji: '🍒', price: 400, unit: 'kg', change: 15.2, category: 'fruit' },
  { id: 'f10', name: 'Peach', emoji: '🍑', price: 150, unit: 'kg', change: -1.5, category: 'fruit' },
  { id: 'f11', name: 'Kiwi', emoji: '🥝', price: 40, unit: 'piece', change: 3.0, category: 'fruit' },
  { id: 'f12', name: 'Pear', emoji: '🍐', price: 130, unit: 'kg', change: -0.5, category: 'fruit' },
  { id: 'f13', name: 'Lemon', emoji: '🍋', price: 5, unit: 'piece', change: 20.0, category: 'fruit' },
  { id: 'f14', name: 'Coconut', emoji: '🥥', price: 35, unit: 'piece', change: 0, category: 'fruit' },
  { id: 'f15', name: 'Avocado', emoji: '🥑', price: 90, unit: 'piece', change: -2.0, category: 'fruit' },

  // Grains/Others (15)
  { id: 'g1', name: 'Rice', emoji: '🍚', price: 55, unit: 'kg', change: 1.0, category: 'grain' },
  { id: 'g2', name: 'Wheat', emoji: '🌾', price: 42, unit: 'kg', change: -2.0, category: 'grain' },
  { id: 'g3', name: 'Sunflower Seeds', emoji: '🌻', price: 90, unit: 'kg', change: 3.5, category: 'grain' },
  { id: 'g4', name: 'Coffee Beans', emoji: '☕', price: 280, unit: 'kg', change: 1.8, category: 'grain' },
  { id: 'g5', name: 'Tea Leaves', emoji: '🍃', price: 220, unit: 'kg', change: -0.5, category: 'grain' },
  { id: 'g6', name: 'Cotton', emoji: '☁️', price: 7500, unit: 'quintal', change: 4.5, category: 'grain' },
  { id: 'g7', name: 'Soybean', emoji: '🫘', price: 48, unit: 'kg', change: -1.5, category: 'grain' },
  { id: 'g8', name: 'Mustard', emoji: '🌼', price: 65, unit: 'kg', change: -3.0, category: 'grain' },
  { id: 'g9', name: 'Sugarcane', emoji: '🎋', price: 320, unit: 'ton', change: 2.0, category: 'grain' },
  { id: 'g10', name: 'Peanuts', emoji: '🥜', price: 85, unit: 'kg', change: 1.2, category: 'grain' },
  { id: 'g11', name: 'Cumin', emoji: '🍛', price: 350, unit: 'kg', change: 25.0, category: 'grain' },
  { id: 'g12', name: 'Black Pepper', emoji: '🧂', price: 450, unit: 'kg', change: 2.1, category: 'grain' },
  { id: 'g13', name: 'Clove', emoji: '🌿', price: 800, unit: 'kg', change: -0.4, category: 'grain' },
  { id: 'g14', name: 'Cardamom', emoji: '🍃', price: 1200, unit: 'kg', change: 5.0, category: 'grain' },
  { id: 'g15', name: 'Barley', emoji: '🌾', price: 35, unit: 'kg', change: 0, category: 'grain' },
];

const Market: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = STRINGS[lang];
  const [filter, setFilter] = useState<string>('');
  const [category, setCategory] = useState<string>('all');

  useEffect(() => {
    const savedCat = localStorage.getItem('market_category');
    if (savedCat) setCategory(savedCat);
  }, []);

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    localStorage.setItem('market_category', cat);
  };

  const filteredItems = MOCK_PRICES.filter(item => {
    const matchesFilter = item.name.toLowerCase().includes(filter.toLowerCase());
    const matchesCategory = category === 'all' || item.category === category;
    return matchesFilter && matchesCategory;
  });

  return (
    <div className="space-y-6 max-w-2xl mx-auto animate-in fade-in duration-500 pb-12">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">{t.marketPrices}</h1>
        <p className="text-slate-500 font-medium">Live market rates for crops</p>
      </header>

      <div className="flex flex-col space-y-3">
        <div className="relative">
          <input
            type="text"
            placeholder="Search crop..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm"
          />
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
        </div>
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {['all', 'fruit', 'vegetable', 'grain'].map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                category === cat ? 'bg-emerald-600 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 divide-y divide-slate-100">
          {filteredItems.map(item => (
            <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-slate-50 border border-slate-100 shadow-inner">
                  {item.emoji}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                  <p className="text-xs text-slate-500">per {item.unit}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-extrabold text-slate-900">₹{item.price}</div>
                <div className="flex items-center justify-end space-x-1">
                  {item.change > 0 ? (
                    <>
                      <ICONS.ArrowUp />
                      <span className="text-xs font-bold text-emerald-600">+{item.change}%</span>
                    </>
                  ) : item.change < 0 ? (
                    <>
                      <ICONS.ArrowDown />
                      <span className="text-xs font-bold text-rose-600">{item.change}%</span>
                    </>
                  ) : (
                    <span className="text-xs font-bold text-slate-400">{t.stable}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Market;
