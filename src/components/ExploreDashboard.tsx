import { useState } from "react";
import { 
  Search, Mic, Compass, Calendar, Leaf, Palmtree, ArrowRight, 
  MapPin, Star, Heart, Flame, Sparkles, Tag, Ticket, HelpCircle, 
  Map, List, Gift, Grid, BellOff 
} from "lucide-react";
import { Trip } from "../types";
import { CATEGORIES, POP_DESTINATIONS } from "../data";

interface ExploreDashboardProps {
  trips: Trip[];
  wishlist: string[];
  onToggleWishlist: (tripId: string) => void;
  onSelectTrip: (tripId: string) => void;
  onNavigateToTab: (tab: "explore" | "wishlist" | "bookings" | "deals") => void;
  currency: "₹" | "$";
  onApplyPromoCode: (code: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: any) => void;
}

export default function ExploreDashboard({
  trips,
  wishlist,
  onToggleWishlist,
  onSelectTrip,
  onNavigateToTab,
  currency,
  onApplyPromoCode,
  activeCategory,
  setActiveCategory
}: ExploreDashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [showNotificationCount, setShowNotificationCount] = useState(true);

  // Helper to convert rate
  const formatPrice = (price: number) => {
    if (currency === "₹") {
      // Check if price is in INR or USD
      return `₹${price.toLocaleString("en-IN")}`;
    } else {
      // Convert INR (roughly / 83) if pricing doesn't have "$"
      const dollars = Math.round(price / 83);
      return `$${dollars}`;
    }
  };

  const copyCoupon = () => {
    setCopiedCoupon(true);
    onApplyPromoCode("MICRO20");
    setTimeout(() => {
      setCopiedCoupon(false);
    }, 2500);
  };

  // Find MUNNAR ESCAPE as featured
  const featuredTrip = trips.find(t => t.id === "munnar-tea-valley") || trips[0];

  // Filter trips for grid
  const filteredTrips = trips.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || t.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full h-full pb-20 overflow-y-auto no-scrollbar bg-slate-50 relative">
      {/* Top Header Row with status & bell */}
      <div className="px-5 pt-6 pb-2 bg-white flex justify-between items-center z-20">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
              alt="Sandra profile icon"
              className="w-10 h-10 rounded-full object-cover border-2 border-primary-brand"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
          </div>
          <div>
            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">Hello, Sandra 👋</p>
            <h1 className="text-xl font-black text-slate-950 tracking-tight font-display mt-1">Micro Trips</h1>
          </div>
        </div>

        {/* Bell Button */}
        <button 
          onClick={() => {
            setShowNotificationCount(false);
            alert("Latest travel notifications: Your Munnar escape code 'MICRO20' is now ready to use!");
          }}
          className="relative w-10 h-10 rounded-full border border-slate-150 hover:bg-slate-50 flex items-center justify-center cursor-pointer transition-colors"
        >
          <BellOff className="w-4.5 h-4.5 text-slate-600" />
          {showNotificationCount && (
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-600 rounded-full border border-white animate-pulse" />
          )}
        </button>
      </div>

      {/* Dynamic Search Destinations Area */}
      <div className="px-5 mt-4">
        <div className="relative flex items-center bg-white border border-slate-150 rounded-2xl p-1 shadow-premium-soft focus-within:ring-2 focus-within:ring-primary-brand/35 transition-all">
          <Search className="w-4.5 h-4.5 text-slate-400 ml-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search destinations, hikes, trips..."
            className="flex-1 min-w-0 bg-transparent text-xs font-semibold px-2.5 outline-none placeholder-slate-400 text-slate-900 border-none"
          />
          <button 
            onClick={() => setSearchQuery("Beach")}
            className="p-2 text-slate-400 hover:text-slate-600 outline-none cursor-pointer"
            title="Search voice mock option"
          >
            <Mic className="w-4.5 h-4.5 text-primary-brand" />
          </button>
        </div>
      </div>

      {/* Category Selection Filter Line */}
      <div className="mt-5">
        <h3 className="px-5 text-sm font-black text-slate-900 font-display tracking-tight mb-3">Categories</h3>
        <div className="flex gap-3 overflow-x-auto px-5 pb-2 no-scrollbar scroll-smooth">
          {/* Custom ALL Category button */}
          <button
            onClick={() => setActiveCategory("All")}
            className={`flex items-center gap-2 h-10 px-4 rounded-xl text-xs font-bold whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
              activeCategory === "All"
                ? "bg-primary-brand border-primary-brand text-white shadow-md shadow-blue-500/10"
                : "bg-white border-slate-150 text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>All Trips</span>
          </button>

          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 h-10 px-4 rounded-xl text-xs font-bold whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-primary-brand border-primary-brand text-white shadow-md shadow-blue-500/10"
                    : "bg-white border-slate-150 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {cat.icon === "Calendar" && <Calendar className="w-3.5 h-3.5" />}
                {cat.icon === "Compass" && <Compass className="w-3.5 h-3.5" />}
                {cat.icon === "Leaf" && <Leaf className="w-3.5 h-3.5" />}
                {cat.icon === "Palmtree" && <Palmtree className="w-3.5 h-3.5" />}
                {cat.icon === "Banknote" && <Tag className="w-3.5 h-3.5" />}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Card */}
      <div className="px-5 mt-5">
        <div className="flex justify-between items-end mb-3">
          <h3 className="text-sm font-black text-slate-900 font-display tracking-tight">Featured Trips</h3>
          <button 
            onClick={() => onNavigateToTab("explore")}
            className="text-[11px] font-black text-primary-brand hover:underline flex items-center gap-0.5 outline-none"
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Big Visual featured container */}
        <div 
          onClick={() => onSelectTrip(featuredTrip.id)}
          className="bg-white rounded-[24px] border border-slate-150 overflow-hidden shadow-premium-soft relative group cursor-pointer active:scale-[0.99] transition-all"
        >
          {/* Cover image wrap */}
          <div className="h-56 relative w-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=600"
              alt="Munnar Valley cover"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            {/* Dark bottom gradients inside picture */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Float Heart */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleWishlist(featuredTrip.id);
              }}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/45 backdrop-blur-md flex items-center justify-center cursor-pointer transition-colors active:scale-90"
            >
              <Heart 
                className={`w-4.5 h-4.5 transition-colors ${
                  wishlist.includes(featuredTrip.id) ? "text-red-600 fill-red-600" : "text-white"
                }`} 
              />
            </button>

            {/* Quick Tag */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-container/90 text-white backdrop-blur-md text-[9px] uppercase font-bold tracking-wider">
              <Flame className="w-3 h-3 text-amber-300" />
              <span>Best Seller</span>
            </div>

            {/* Bottom floating details in image */}
            <div className="absolute bottom-4 inset-x-4 flex justify-between items-end text-white">
              <div>
                <h4 className="text-lg font-black tracking-tight font-display drop-shadow-sm leading-tight">
                  Munnar Escape
                </h4>
                <p className="text-[10px] text-white/80 font-semibold drop-shadow mt-1 flex items-center gap-2">
                  <span className="inline-flex items-center gap-0.5 bg-black/30 backdrop-blur-sm px-1.5 py-0.5 rounded text-white text-[9px]">2 Days</span>
                  <span>• Kerala, India</span>
                  <span className="inline-flex items-center gap-0.5 text-amber-300">★ 4.9 (1.2k)</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-white/70 uppercase font-black uppercase tracking-wider">Starting At</p>
                <p className="text-lg font-black font-display text-amber-400 leading-none">
                  {formatPrice(3499)}
                  <span className="text-[10px] text-white/70 font-sans font-medium">/person</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Promos/Coupons claim bar */}
      <div className="px-5 mt-5">
        <div 
          onClick={copyCoupon}
          className="bg-amber-650 bg-gradient-to-r from-amber-700 to-amber-600 text-white rounded-[20px] p-4 flex items-center justify-between relative overflow-hidden shadow-md active:scale-[0.99] transition-all cursor-pointer group"
        >
          {/* Abstract background graphics representing coupons */}
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform" />
          <Ticket className="absolute right-5 w-16 h-16 text-white/15 rotate-12 stroke-[1]" />

          <div className="relative z-10 flex gap-4 items-center">
            {/* Promo label circle */}
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Gift className="w-5.5 h-5.5 text-white animate-bounce" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-amber-200">20% Off Holiday Use</p>
              <p className="text-sm font-black font-display tracking-tight text-white mt-0.5">Promo coupon: MICRO20</p>
              <span className="inline-block mt-1 text-[9px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded text-amber-100">
                {copiedCoupon ? "Claimed ✓ Coupon Applied!" : "LIMIT TIME OFFER! CLICK TO CLAIM"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Destination Bubbles/Grid */}
      <div className="mt-5">
        <div className="flex justify-between items-end px-5 mb-3">
          <h3 className="text-sm font-black text-slate-900 font-display tracking-tight">Popular Destinations</h3>
          <button 
            onClick={() => onNavigateToTab("explore")}
            className="text-[11px] font-black text-primary-brand hover:underline"
          >
            See All
          </button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto px-5 pb-2 no-scrollbar scroll-smooth">
          {POP_DESTINATIONS.map((dest, idx) => (
            <button
              key={idx}
              onClick={() => setSearchQuery(dest.name)}
              className="flex flex-col items-center shrink-0 group block outline-none active:scale-95 transition-transform"
            >
              <div className="w-16 h-16 rounded-2xl border border-slate-150 overflow-hidden relative shadow-sm group-hover:border-primary-brand transition-colors">
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors" />
              </div>
              <span className="text-[11px] font-bold text-slate-700 mt-2 font-sans group-hover:text-primary-brand">{dest.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recommended Trips list vertical */}
      <div className="px-5 mt-5">
        <h3 className="text-sm font-black text-slate-900 font-display tracking-tight mb-3">Recommended For You</h3>

        {/* Trips lists container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTrips.slice(1, 4).map((trip) => {
            const hasWishlisted = wishlist.includes(trip.id);
            return (
              <div
                key={trip.id}
                onClick={() => onSelectTrip(trip.id)}
                className="bg-white rounded-[20px] border border-slate-150 overflow-hidden p-3 flex gap-4 hover:border-slate-200 shadow-premium-soft cursor-pointer active:scale-[0.99] transition-all relative group"
              >
                {/* Product/Card side thumb */}
                <div className="w-24 h-24 rounded-xl overflow-hidden relative bg-slate-100 shrink-0">
                  <img
                    src={trip.image}
                    alt={trip.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating heart toggle directly inside list */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(trip.id);
                    }}
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/70 backdrop-blur-sm flex items-center justify-center hover:bg-white text-slate-600 transition-colors cursor-pointer active:scale-90"
                  >
                    <Heart className={`w-3.5 h-3.5 ${hasWishlisted ? "text-red-600 fill-red-600" : ""}`} />
                  </button>
                </div>

                {/* Text credentials details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div>
                    <h4 className="text-xs font-black text-slate-900 leading-tight tracking-tight font-display text-ellipsis overflow-hidden whitespace-nowrap">
                      {trip.title}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-semibold mt-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="text-ellipsis overflow-hidden whitespace-nowrap">{trip.location}</span>
                    </p>
                    <p className="text-[10px] text-slate-500 font-medium mt-1">
                      {trip.duration}
                    </p>
                  </div>

                  <div className="flex justify-between items-end mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span className="text-[10px] font-bold text-slate-800">{trip.rating}</span>
                      <span className="text-[9px] text-slate-400 font-normal">({trip.reviewCount})</span>
                    </div>
                    <p className="text-xs font-black text-primary-brand font-display">
                      {formatPrice(trip.price)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredTrips.length <= 1 && (
            <div className="text-center py-8 bg-white rounded-2xl border border-dashed border-slate-200 p-4">
              <Compass className="w-10 h-10 text-slate-300 mx-auto animate-bounce mb-2" />
              <p className="text-xs font-bold text-slate-600">No active trips found in category!</p>
              <button 
                onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
                className="text-[10px] font-bold text-primary-brand underline cursor-pointer mt-1 block mx-auto outline-none"
              >
                Reset tags and search
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
