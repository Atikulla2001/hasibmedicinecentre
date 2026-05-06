import React, { useState, useEffect } from 'react';
import {
  Search, ShoppingCart, User, Phone, PlusSquare, Menu, X,
  MapPin, Plus, Minus, ChevronLeft, ChevronRight, Filter, Mail, Upload, FileText, CheckCircle, Trash2, Info
} from 'lucide-react';

const PharmacyApp = () => {
  // --- States ---
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isUploaded, setIsUploaded] = useState(false);

  // স্লাইডার ডাটা (ছবিসহ)
  const slides = [
    { id: 1, title: "সব ওষুধে ১০% ছাড়!", subtitle: "ঘরে বসেই অর্ডার করুন আপনার প্রয়োজনীয় ওষুধ", bg: "bg-green-600", image: "https://placeholder.com" },
    { id: 2, title: "দ্রুততম হোম ডেলিভারি", subtitle: "জরুরি প্রয়োজনে আমরা আছি আপনার পাশে ২৪ ঘণ্টা", bg: "bg-blue-600", image: "https://placeholder.com" }
  ];

  // ক্যাটাগরি লিস্ট
  const categories = ["All", "Tablet", "Capsule", "Liquid"];

  // ওষুধের তালিকা (বিস্তারিত ডাটা)
  const medicines = [
    { id: 1, name: "Napa Extend", power: "665 mg", price: 15, category: "Tablet", image: "https://placeholder.com", desc: "জ্বর এবং ব্যথানাশক হিসেবে কাজ করে। এটি প্যারাসিটামল গ্রুপের ওষুধ।", usage: "খাবার পর দিনে ২-৩ বার অথবা ডাক্তারের পরামর্শ অনুযায়ী।" },
    { id: 2, name: "Fexo 120", power: "120 mg", price: 80, category: "Tablet", image: "https://placeholder.com", desc: "অ্যালার্জি, হাঁচি এবং সর্দি দূর করতে ব্যবহৃত হয়।", usage: "প্রতিদিন রাতে ১টি করে অথবা ডাক্তারের পরামর্শে।" },
    { id: 3, name: "Seclo 20", power: "20 mg", price: 70, category: "Capsule", image: "https://placeholder.com", desc: "গ্যাস্ট্রিক বা এসিডিটির সমস্যার সমাধান দেয়।", usage: "খাওয়ার ৩০ মিনিট আগে সেবন করতে হয়।" },
    { id: 4, name: "Savlon", power: "500 ml", price: 240, category: "Liquid", image: "https://placeholder.com", desc: "জীবাণুনাশক হিসেবে হাত বা ক্ষত পরিষ্কার করতে ব্যবহৃত হয়।", usage: "শুধুমাত্র বাহ্যিক ব্যবহারের জন্য।" },
    { id: 5, name: "Sergel 20", power: "20 mg", price: 50, category: "Capsule", image: "https://placeholder.com", desc: "গ্যাস্ট্রিক ও বুক জ্বালাপোড়া কমাতে কার্যকর।", usage: "খাবার আগে সেবন করুন।" },
    { id: 6, name: "Alatrol", power: "10 mg", price: 30, category: "Tablet", image: "https://placeholder.com", desc: "অ্যালার্জিজনিত চুলকানি ও সর্দি কমাতে ব্যবহৃত হয়।", usage: "দৈনিক ১টি।" }
  ];

  // --- লজিক: সার্চ এবং ফিল্টার ---
  const filteredMedicines = (medicines || []).filter(med => {
    const matchesCategory = selectedCategory === "All" || med.category === selectedCategory;
    const matchesSearch = med.name.toLowerCase().includes((searchQuery || "").toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --- লজিক: শপিং কার্ট ---
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    setIsCartOpen(true);
  };

  const updateQty = (id, change) => {
    setCart(cart.map(item => item.id === id ? { ...item, qty: Math.max(1, item.qty + change) } : item));
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);

  // অটো স্লাইডার লজিক
  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1)), 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // --- সাকসেস পেজ ---
  if (orderPlaced) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-gray-50">
        <CheckCircle size={100} className="text-green-500 mb-6 animate-bounce" />
        <h1 className="text-4xl font-black text-gray-800 mb-4 tracking-tighter">অর্ডার সফল হয়েছে!</h1>
        <p className="text-gray-500 max-w-md mb-8 leading-relaxed font-medium">আপনার ওষুধ শীঘ্রই পৌঁছে যাবে। আমাদের সাথে থাকার জন্য ধন্যবাদ।</p>
        <button onClick={() => { setOrderPlaced(false); setCart([]); }} className="bg-green-600 text-white px-12 py-4 rounded-3xl font-black text-xl shadow-2xl hover:bg-green-700 transition-all active:scale-95">হোমে ফিরে যান</button>
      </div>
    );
  }

  return (
    <div className="w-full font-sans bg-gray-50 min-h-screen flex flex-col relative overflow-x-hidden">

      {/* ১. টপ বার */}
      <div className="bg-green-800 text-white py-2 px-4 text-[10px] md:text-sm flex justify-between items-center z-50">
        <div className="flex items-center gap-3">
          <span><Phone size={14} className="inline mr-1" /> +৮৮০ ১২৩৪৫৬৭৮৯০</span>
          <span className="hidden sm:inline border-l border-green-600 pl-3 font-medium"><MapPin size={14} className="inline mr-1" /> ঢাকা, বাংলাদেশ</span>
        </div>
        <div className="font-medium italic tracking-wider uppercase text-[9px] md:text-[11px]">২৪ ঘণ্টা হোম ডেলিভারি সুবিধা</div>
      </div>

      {/* ২. হেডার */}
      <header className="bg-white shadow-sm sticky top-0 z-40 border-b border-gray-100">
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <PlusSquare className="text-green-600 w-8 h-8 md:w-10 md:h-10" />
            <h1 className="text-xl md:text-2xl font-black text-gray-800 tracking-tighter uppercase leading-none">জননী <span className="text-green-600">ফার্মেসি</span></h1>
          </div>

          <div className="hidden md:flex flex-grow max-w-xl relative mx-4">
            <input
              type="text"
              placeholder="ওষুধের নাম লিখে খুঁজুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border-2 border-gray-100 rounded-full py-2 px-6 focus:border-green-500 outline-none transition-all bg-gray-50 text-sm"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>

          <div className="flex items-center gap-4">
            <div className="relative p-2 text-gray-600 hover:text-green-600 cursor-pointer transition" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart size={26} />
              <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full border-2 border-white">{cart.length}</span>
            </div>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X size={28} /> : <Menu size={28} />}</button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t p-5 space-y-4 shadow-xl">
            <a href="#" className="block font-bold text-gray-700">হোম</a>
            <button className="w-full bg-red-500 text-white py-3 rounded-xl font-bold">প্রেসক্রিপশন আপলোড</button>
          </div>
        )}
      </header>

      {/* ৩. প্রো স্লাইডার (ছবিসহ) */}
      <section className="relative h-[250px] md:h-[400px] overflow-hidden group">
        {slides.map((slide, index) => (
          <div key={slide.id} className={`absolute inset-0 transition-all duration-1000 flex items-center ${slide.bg} ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}>
            <div className="container mx-auto px-6 grid md:grid-cols-2 items-center text-white">
              <div className="space-y-4 text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-black leading-tight drop-shadow-md">{slide.title}</h2>
                <p className="text-lg opacity-90">{slide.subtitle}</p>
                <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-black hover:shadow-xl transition-all">অর্ডার করুন</button>
              </div>
              <div className="hidden md:flex justify-end">
                <img src={slide.image} alt="Banner" className="rounded-2xl shadow-2xl max-w-sm rotate-2 group-hover:rotate-0 transition-transform duration-500" />
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => setCurrentSlide(prev => (prev === 0 ? slides.length - 1 : prev - 1))} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 p-2 rounded-full text-white hover:bg-white/40 transition"><ChevronLeft size={24} /></button>
        <button onClick={() => setCurrentSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1))} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 p-2 rounded-full text-white hover:bg-white/40 transition"><ChevronRight size={24} /></button>
      </section>

      {/* ৪. প্রেসক্রিপশন আপলোড */}
      <section className="container mx-auto px-4 mt-8">
        <div className="bg-white border-2 border-dashed border-green-200 rounded-[2.5rem] p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm hover:border-green-500 transition-all">
          <div className="flex items-center gap-5 flex-col md:flex-row text-center md:text-left">
            <div className="bg-green-100 p-4 rounded-full text-green-600"><FileText size={36} /></div>
            <div>
              <h3 className="text-2xl font-black text-gray-800">প্রেসক্রিপশন আপলোড করুন</h3>
              <p className="text-sm text-gray-500 font-medium italic">আপনার ছবি দিন, আমরা ওষুধ খুঁজে দেব!</p>
            </div>
          </div>
          <label className="bg-green-600 text-white px-10 py-4 rounded-2xl font-black text-lg flex items-center gap-2 cursor-pointer shadow-lg hover:bg-green-700 transition">
            <Upload size={22} /> ফাইল সিলেক্ট করুন
            <input type="file" className="hidden" onChange={() => { setIsUploaded(true); setTimeout(() => setIsUploaded(false), 3000) }} />
          </label>
        </div>
      </section>

      {/* ৫. ফিল্টার ও প্রোডাক্ট গ্রিড */}
      <main className="container mx-auto px-4 py-12 flex-grow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <h2 className="text-3xl font-black text-gray-800 border-l-8 border-green-600 pl-4 tracking-tighter uppercase">ওষুধের তালিকা</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-7 py-2.5 rounded-full text-sm font-black transition-all ${selectedCategory === cat ? "bg-green-600 text-white shadow-lg border-green-600" : "bg-white text-gray-500 hover:bg-green-50 border border-gray-100"}`}>
                {cat === "All" ? "সবগুলো" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {filteredMedicines.map((med) => (
            <div key={med.id} onClick={() => setSelectedProduct(med)} className="bg-white rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 overflow-hidden group cursor-pointer flex flex-col">
              <div className="h-44 bg-gray-50 flex items-center justify-center p-6 overflow-hidden">
                <img src={med.image} alt={med.name} className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6 flex-grow">
                <h3 className="font-bold text-gray-800 text-lg">{med.name}</h3>
                <p className="text-gray-400 text-xs mb-4 font-medium">{med.power}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-2xl font-black text-gray-900">৳{med.price}</span>
                  <button className="bg-green-600 text-white p-2.5 rounded-2xl shadow-lg active:scale-90 transition-all" onClick={(e) => { e.stopPropagation(); addToCart(med); }}><Plus size={22} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ৬. শপিং কার্ট সাইড ড্রয়ার */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-8 border-b flex justify-between items-center bg-green-600 text-white">
              <h2 className="text-2xl font-black flex items-center gap-3"><ShoppingCart /> কার্ট ({cart.length})</h2>
              <button onClick={() => setIsCartOpen(false)}><X size={32} /></button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-24 text-gray-300 font-bold italic text-lg">আপনার কার্ট খালি।</div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 items-center bg-white p-5 rounded-3xl border shadow-sm">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-contain bg-gray-50 p-2" />
                    <div className="flex-grow">
                      <h4 className="font-black text-gray-800 text-sm">{item.name}</h4>
                      <p className="text-green-600 font-black">৳{item.price * item.qty}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <button onClick={() => updateQty(item.id, -1)} className="p-1 bg-gray-100 rounded-lg transition-colors"><Minus size={14} /></button>
                        <span className="font-black text-lg">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-1 bg-gray-100 rounded-lg transition-colors"><Plus size={14} /></button>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={24} /></button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t bg-gray-50 rounded-t-[3rem] shadow-inner space-y-6">
                <div className="flex justify-between items-center text-2xl font-black text-gray-800"><span>মোট টাকা:</span><span className="text-green-600">৳{cartTotal}</span></div>
                <button onClick={() => { setIsCartOpen(false); setOrderPlaced(true); }} className="w-full bg-green-600 text-white py-5 rounded-[2rem] font-black text-xl shadow-xl shadow-green-100 hover:bg-green-700 transition-all uppercase tracking-widest">অর্ডার কনফার্ম করুন</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ৭. প্রোডাক্ট পপআপ ডিটেইলস */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in zoom-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl relative">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-red-50 transition-all"><X size={24} /></button>
            <div className="flex gap-8 mb-8 flex-col md:flex-row items-center md:items-start text-left">
              <div className="w-40 h-40 bg-gray-50 rounded-[2rem] p-6 flex items-center justify-center shadow-inner"><img src={selectedProduct.image} alt={selectedProduct.name} className="max-h-full object-contain" /></div>
              <div><h2 className="text-3xl font-black text-gray-800 leading-tight">{selectedProduct.name}</h2><p className="text-green-600 font-black text-3xl mt-2">৳ {selectedProduct.price}</p></div>
            </div>
            <div className="space-y-4 text-sm font-medium text-left">
              <div className="bg-blue-50 p-5 rounded-3xl border border-blue-100 leading-relaxed text-blue-700"><strong>বর্ণনা:</strong> {selectedProduct.desc}</div>
              <div className="bg-orange-50 p-5 rounded-3xl border border-orange-100 leading-relaxed text-orange-700"><strong>সেবন বিধি:</strong> {selectedProduct.usage}</div>
            </div>
            <button className="w-full bg-green-600 text-white mt-8 py-5 rounded-[1.5rem] font-black text-xl shadow-xl shadow-green-100 hover:bg-green-700 transition-all" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null) }}>কার্টে যোগ করুন</button>
          </div>
        </div>
      )}

      {/* ৮. পূর্ণাঙ্গ ফুটার (ডিটেইলস সহ) */}
      <footer className="bg-gray-900 text-gray-400 pt-20 pb-10 mt-auto">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-white"><PlusSquare className="text-green-500 w-10 h-10" /><span className="text-3xl font-black uppercase tracking-tighter leading-none">জননী <span className="text-green-500">ফার্মেসি</span></span></div>
            <p className="text-sm leading-relaxed font-medium">আপনার বিশ্বস্ত স্বাস্থ্যসেবা অংশীদার। আমরা দিচ্ছি ১০০% অরিজিনাল ওষুধ এবং দ্রুততম হোম ডেলিভারি সুবিধা আপনার ঘরের দোরগোড়ায়।</p>
          </div>
          <div>
            <h4 className="text-white font-black text-lg mb-8 border-l-4 border-green-500 pl-4 uppercase tracking-widest">কুইক লিঙ্ক</h4>
            <ul className="space-y-4 text-sm font-bold tracking-wide italic"><li>ওষুধের তালিকা</li><li>বেবি কেয়ার প্রোডাক্ট</li><li>প্রেসক্রিপশন আপলোড</li><li>যোগাযোগ করুন</li></ul>
          </div>
          <div>
            <h4 className="text-white font-black text-lg mb-8 border-l-4 border-green-500 pl-4 uppercase tracking-widest">যোগাযোগ</h4>
            <div className="space-y-6 text-sm italic">
              <p className="flex items-start gap-4"><MapPin size={22} className="text-green-500 shrink-0" /><span>ধানমন্ডি, ঢাকা, বাংলাদেশ</span></p>
              <p className="flex items-center gap-4"><Phone size={20} className="text-green-500 shrink-0" /><span className="font-black">+৮৮০ ১২৩৪৫৬৭৮৯০</span></p>
              <p className="flex items-center gap-4"><Mail size={20} className="text-green-500 shrink-0" /><span>info@jananipharmacy.com</span></p>
            </div>
          </div>
          <div>
            <h4 className="text-white font-black text-lg mb-8 border-l-4 border-green-500 pl-4 uppercase tracking-widest">অর্ডার দিন</h4>
            <button className="bg-green-600 text-white px-10 py-3 rounded-full font-black shadow-lg shadow-green-900/20 active:scale-95 transition-all">কল করুন</button>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-10 pt-8 border-t border-gray-800 text-center text-[10px] font-bold tracking-[0.3em] uppercase opacity-40">&copy; ২০২৪ জননী ফার্মেসি। সর্বস্বত্ব সংরক্ষিত।</div>
      </footer>

      {/* আপলোড সাকসেস মেসেজ */}
      {isUploaded && (
        <div className="fixed top-24 right-6 bg-green-500 text-white px-8 py-4 rounded-3xl flex items-center gap-3 shadow-2xl animate-bounce z-50 font-black">
          <CheckCircle size={24} /> আপলোড সফল হয়েছে!
        </div>
      )}
    </div>
  );
};

export default PharmacyApp;
