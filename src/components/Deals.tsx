import React, { useState } from "react";
import { Sparkles, Ticket, Flame, Check, Mail, BadgePercent, Compass, Grid, ArrowRight } from "lucide-react";

interface DealsProps {
  currency: "₹" | "$";
  onApplyPromoCode: (code: string) => void;
  onExploreMore: () => void;
}

export default function Deals({ currency, onApplyPromoCode, onExploreMore }: DealsProps) {
  const [activeTab, setActiveTab] = useState<"All" | "Last Minute" | "Seasonal">("All");
  const [subscribedEmail, setSubscribedEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [claimedVoucher, setClaimedVoucher] = useState(false);
  const [selectedDealAlert, setSelectedDealAlert] = useState<string | null>(null);

  const formatPrice = (usd: number) => {
    if (currency === "₹") {
      const inr = usd * 83;
      return `₹${Math.round(inr).toLocaleString("en-IN")}`;
    } else {
      return `$${usd}`;
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribedEmail) {
      setIsSubscribed(true);
      setTimeout(() => {
        setSubscribedEmail("");
      }, 3000);
    }
  };

  const claimDeal = (dealName: string) => {
    setClaimedVoucher(true);
    setSelectedDealAlert(dealName);
    onApplyPromoCode("MICRO20");
    setTimeout(() => {
      setClaimedVoucher(false);
    }, 4000);
  };

  const dealHighlights = [
    {
      title: "Alpine Retreat",
      tagline: "Grindelwald, Switzerland",
      tag: "Seasonal",
      discount: "30% OFF",
      originalPrice: 1200,
      discountedPrice: 840,
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Santorini Sunsets",
      tagline: "Leaves in 3 days",
      tag: "Last Minute",
      discount: "Leaves in 3 days",
      originalPrice: 1200,
      discountedPrice: 650,
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=400"
    }
  ];

  const filteredDeals = dealHighlights.filter(d => {
    if (activeTab === "All") return true;
    if (activeTab === "Last Minute" && d.tag === "Last Minute") return true;
    if (activeTab === "Seasonal" && d.tag === "Seasonal") return true;
    return false;
  });

  return (
    <div className="w-full h-full pb-20 overflow-y-auto no-scrollbar bg-slate-50 relative">
      
      {/* Dynamic Claim voucher banner toast */}
      {selectedDealAlert && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-gray-900 border border-white/10 text-white rounded-full p-3 px-5 shadow-2xl z-50 flex items-center justify-between gap-3 text-xs w-[85%] max-w-sm">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span className="font-extrabold text-[10px] leading-tight select-none">Claimed {selectedDealAlert}! code applied!</span>
          </div>
          <button 
            onClick={() => setSelectedDealAlert(null)}
            className="text-[10px] uppercase font-bold text-gray-400 hover:text-white"
          >
            Done
          </button>
        </div>
      )}

      {/* Header */}
      <div className="bg-white px-5 pt-7 pb-4 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-black text-slate-950 font-display tracking-tight">Active Flash Deals</h1>
          <p className="text-[11px] text-slate-400 font-semibold mt-1">Exclusive discounts on micro excursions.</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
          <BadgePercent className="w-5.5 h-5.5 animate-pulse" />
        </div>
      </div>

      {/* 1. Maldives Hero card */}
      <div className="px-5 mt-5">
        <div className="bg-gradient-to-tr from-sky-400 via-sky-500 to-indigo-600 rounded-[28px] overflow-hidden text-white relative shadow-lg relative h-48 flex flex-col justify-end p-5">
          {/* Background image fade */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&q=80&w=400" 
              alt="Maldives ocean breeze" 
              className="w-full h-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />
          </div>

          <div className="relative z-10 space-y-2">
            <div>
              <span className="inline-block bg-white/20 px-2 py-0.5 rounded text-[8px] uppercase font-bold tracking-widest leading-none mb-1 text-sky-100">61% SOLD</span>
              <h2 className="text-xl font-black font-display leading-none tracking-tight">Maldives Escape</h2>
              <p className="text-[10px] text-sky-150 text-blue-50 font-semibold leading-normal">
                Limited luxury villas at 45% off. Your dream holiday is just a click away.
              </p>
            </div>
            
            <button
              onClick={() => claimDeal("Maldives Luxury Escape")}
              className="h-10 bg-primary-container hover:bg-primary-brand-dark px-5 text-xs font-black uppercase tracking-wider text-white rounded-xl active:scale-95 transition-all shadow-md float-left select-none outline-none cursor-pointer"
            >
              Claim Deal & Apply Voucher
            </button>
          </div>
        </div>
      </div>

      {/* Filter Options */}
      <div className="px-5 mt-5">
        <div className="bg-white p-1 rounded-xl flex gap-1 border border-slate-150">
          {(["All Deals", "Last Minute", "Seasonal Specials"] as const).map((tab) => {
            const val = tab === "All Deals" ? "All" : tab === "Last Minute" ? "Last Minute" : "Seasonal";
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(val)}
                className={`flex-1 py-1.5 text-center text-[10px] tracking-tight font-black uppercase rounded-lg transition-all shrink-0 cursor-pointer ${
                  activeTab === val ? "bg-primary-brand text-white shadow" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Deal highlights */}
      <div className="px-5 mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDeals.map((deal, idx) => (
          <div
            key={idx}
            className="bg-white rounded-[24px] border border-slate-150 overflow-hidden shadow-premium-soft p-3 relative group"
          >
            {/* Visual Header */}
            <div className="h-44 rounded-2xl overflow-hidden relative w-full">
              <img src={deal.image} alt={deal.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              
              {/* Promo rate stamp badge */}
              <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-xl text-[9px] font-black uppercase tracking-wider ${
                deal.tag === "Last Minute" ? "bg-amber-500 text-white" : "bg-emerald-500 text-white"
              }`}>
                {deal.tag === "Last Minute" ? "LAST MINUTE" : deal.discount}
              </div>
            </div>

            {/* Info contents details */}
            <div className="pt-3 pb-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-black text-slate-900 font-display tracking-tight leading-tight">{deal.title}</h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{deal.tagline}</p>
                </div>
                
                <div className="text-right">
                  <p className="text-[10px] text-red-500 line-through font-bold">{formatPrice(deal.originalPrice)}</p>
                  <p className="text-base font-black text-emerald-600 font-display mt-0.5">{formatPrice(deal.discountedPrice)}</p>
                </div>
              </div>

              {/* Action trigger */}
              <div className="mt-3 flex gap-2">
                <button
                  onClick={onExploreMore}
                  className="flex-1 h-9 border border-slate-150 hover:bg-slate-50 rounded-lg text-[10px] font-bold text-slate-600"
                >
                  View Details Map
                </button>
                <button
                  onClick={() => claimDeal(deal.title)}
                  className="flex-1 h-9 bg-primary-container hover:bg-primary-brand text-white rounded-lg text-[10px] font-bold"
                >
                  Claim 20% Extra
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Weekly Highlights section row */}
      <div className="px-5 mt-5">
        <h3 className="text-sm font-black text-slate-900 font-display tracking-tight mb-3">Weekly Highlights</h3>
        
        <div className="space-y-3.5">
          {/* Item 1 */}
          <div 
            onClick={onExploreMore}
            className="bg-white rounded-[20px] p-3 border border-slate-150 flex items-center justify-between gap-3 shadow-premium-soft cursor-pointer active:scale-[0.99] transition-all"
          >
            <div className="flex gap-3 items-center">
              <img 
                src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=150" 
                alt="Tokyo" 
                className="w-12 h-12 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0">
                <h4 className="text-[11px] font-extrabold text-slate-900 truncate tracking-tight font-display text-ellipsis">Tokyo Street Food Tour</h4>
                <p className="text-[9px] text-amber-500 font-bold mt-1">★ 4.9 (1.2k comments)</p>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                  <span className="text-red-500 line-through">{formatPrice(85)}</span>
                  <span className="text-emerald-600 ml-1 font-extrabold">{formatPrice(49)}</span>
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-300" />
          </div>

          {/* Item 2 */}
          <div 
            onClick={onExploreMore}
            className="bg-white rounded-[20px] p-3 border border-slate-150 flex items-center justify-between gap-3 shadow-premium-soft cursor-pointer active:scale-[0.99] transition-all"
          >
            <div className="flex gap-3 items-center">
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=150" 
                alt="Safari" 
                className="w-12 h-12 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0">
                <h4 className="text-[11px] font-extrabold text-slate-900 truncate tracking-tight font-display text-ellipsis">Kruger Safari Lodge</h4>
                <p className="text-[9px] text-amber-500 font-bold mt-1">✓ 3 Nights Package stay</p>
                <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                  <span className="text-red-500 line-through">{formatPrice(2100)}</span>
                  <span className="text-emerald-600 ml-1 font-extrabold">{formatPrice(1450)}</span>
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-300" />
          </div>
        </div>
      </div>

      {/* Subscriber early notification card */}
      <div className="px-5 mt-6 mb-8">
        <div className="bg-primary-container text-white rounded-[24px] p-5 relative overflow-hidden shadow-lg border border-white/5 flex flex-col items-center text-center">
          <Mail className="absolute -left-5 -bottom-5 w-24 h-24 text-white/10" />
          <Ticket className="w-10 h-10 text-amber-300 animate-pulse mb-3" />

          <h3 className="text-sm font-black font-display tracking-tight text-white">Never miss a drop</h3>
          <p className="text-[11px] text-sky-100 font-medium leading-relaxed max-w-[240px] mt-1.5">
            Get notified the second a new flash sale goes live. Members get 1-hour early access.
          </p>

          {isSubscribed ? (
            <div className="mt-4 flex gap-2 items-center text-xs font-bold bg-white/10 px-4 py-2 rounded-full border border-white/20">
              <Check className="w-4 h-4 text-amber-300" />
              <span>✓ Welcome Sandra! Early access enabled!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="w-full mt-4 flex gap-2">
              <input
                type="email"
                required
                value={subscribedEmail}
                onChange={(e) => setSubscribedEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-white/25 border border-white/20 rounded-xl h-11 px-3.5 text-xs outline-none focus:border-white text-white placeholder-sky-200"
              />
              <button
                type="submit"
                className="bg-white text-primary-container hover:bg-slate-50 text-xs font-black uppercase tracking-wider h-11 px-4 rounded-xl cursor-pointer"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>
      </div>

    </div>
  );
}
