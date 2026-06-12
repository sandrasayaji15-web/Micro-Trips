import { useState } from "react";
import { 
  ChevronLeft, Share2, Heart, Star, ShieldAlert, Award, Calendar, 
  MapPin, Clock, MessageSquare, CheckCircle, Info, User, Plus, Minus, Check 
} from "lucide-react";
import { Trip } from "../types";

interface TripDetailProps {
  trip: Trip;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  onBack: () => void;
  onConfirmBooking: (bookingDetails: {
    tripId: string;
    tripTitle: string;
    tripImage: string;
    tripLocation: string;
    dateFrom: string;
    dateTo: string;
    travelers: number;
    amountPaid: number;
    bookingCode: string;
  }) => void;
  currency: "₹" | "$";
  claimedPromo: boolean;
}

export default function TripDetail({
  trip,
  isWishlisted,
  onToggleWishlist,
  onBack,
  onConfirmBooking,
  currency,
  claimedPromo
}: TripDetailProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "itinerary" | "inclusions" | "reviews">("overview");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showBookingSheet, setShowBookingSheet] = useState(false);
  const [travelers, setTravelers] = useState(2);
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Available travel slot dates
  const travelDates = [
    { start: "12 Jun 2025", end: "13 Jun 2025" },
    { start: "18 Jun 2025", end: "19 Jun 2025" },
    { start: "04 Jul 2025", end: "05 Jul 2025" }
  ];

  // Price formatting
  const calculatePrice = (basePrice: number) => {
    let finalBase = basePrice;
    if (claimedPromo) {
      finalBase = basePrice * 0.8; // 20% Discount
    }
    
    // total calculation
    const total = finalBase * travelers;

    if (currency === "₹") {
      return `₹${Math.round(total).toLocaleString("en-IN")}`;
    } else {
      const dollars = Math.round(total / 83);
      return `$${dollars}`;
    }
  };

  const getSinglePersonPriceFormatted = (basePrice: number) => {
    let finalBase = basePrice;
    if (claimedPromo) {
      finalBase = basePrice * 0.8;
    }
    if (currency === "₹") {
      return `₹${Math.round(finalBase).toLocaleString("en-IN")}`;
    } else {
      return `$${Math.round(finalBase / 83)}`;
    }
  };

  const handleBookSubmit = () => {
    setIsLoading(true);
    // Simulate payment transaction
    setTimeout(() => {
      setIsLoading(false);
      setShowBookingSheet(false);
      
      const promoRate = claimedPromo ? 0.8 : 1.0;
      const amountPaidVal = trip.price * travelers * promoRate;

      onConfirmBooking({
        tripId: trip.id,
        tripTitle: trip.title,
        tripImage: trip.image,
        tripLocation: trip.location,
        dateFrom: travelDates[selectedDateIndex].start,
        dateTo: travelDates[selectedDateIndex].end,
        travelers: travelers,
        amountPaid: amountPaidVal,
        bookingCode: `MT${Math.floor(10000000 + Math.random() * 90000000)}`
      });
    }, 1200);
  };

  return (
    <div className="w-full h-full pb-24 overflow-y-auto no-scrollbar bg-slate-50 relative">
      
      {/* 1. Large Header Photo Cover Section */}
      <div className="relative h-96 w-full">
        <img
          src={trip.carouselImages[activeImageIndex] || trip.image}
          alt={trip.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-all duration-300"
        />
        {/* Dark overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />

        {/* Back and tool button overlay floats */}
        <div className="absolute top-5 inset-x-5 flex justify-between items-center z-10">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="flex gap-2">
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert("Trip link copied! Share it with friends.");
              }}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <Share2 className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={onToggleWishlist}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <Heart className={`w-4.5 h-4.5 transition-colors ${isWishlisted ? "text-red-500 fill-red-500" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mini Images Thumbnail Carousel overlay inside cover */}
        <div className="absolute bottom-6 left-5 flex gap-2.5 z-10 max-w-[80%] overflow-x-auto no-scrollbar">
          {trip.carouselImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className={`w-14 h-14 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                activeImageIndex === idx ? "border-primary-brand scale-105" : "border-white/60 opacity-80"
              }`}
            >
              <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
            </button>
          ))}
          {trip.carouselImages.length > 3 && (
            <div className="w-14 h-14 rounded-xl bg-black/60 text-white flex items-center justify-center text-[10px] font-black shrink-0 border border-white/40">
              +{trip.carouselImages.length + 8}
            </div>
          )}
        </div>
      </div>

      {/* 2. Main Content Card floating overlapping */}
      <div className="-mt-4 relative z-10 bg-white rounded-t-[32px] lg:rounded-3xl px-5 pt-6 pb-6 shadow-xl border-t border-slate-100 max-w-7xl mx-auto w-full lg:mt-6 lg:p-8 lg:border">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column contents */}
          <div className="lg:col-span-2">
        
        {/* Title Block */}
        <div className="flex justify-between items-start gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 leading-snug tracking-tight font-display">
              {trip.title}
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-amber-50 text-amber-600 text-[10px] font-bold">
                ★ {trip.rating} ({trip.reviewCount})
              </span>
              <span className="text-[11px] text-slate-400 font-semibold">•</span>
              <span className="text-[11px] text-slate-500 font-bold flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-primary-brand" />
                {trip.location}
              </span>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Per Person</p>
            {claimedPromo && (
              <p className="text-[10px] text-red-600 line-through font-bold">
                {currency === "₹" ? `₹${trip.price}` : `$${Math.round(trip.price / 83)}`}
              </p>
            )}
            <p className="text-xl font-black text-primary-brand font-display mt-0.5">
              {getSinglePersonPriceFormatted(trip.price)}
            </p>
          </div>
        </div>

        {/* Badges checklist */}
        <div className="grid grid-cols-2 gap-2.5 bg-slate-50 border border-slate-150 p-3.5 rounded-2xl mt-5">
          <div className="flex items-center gap-2 text-[11px] text-slate-700 font-bold">
            <CheckCircle className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
            <span>Best Price Guaranteed</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-700 font-bold">
            <Clock className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
            <span>Free Cancellation</span>
          </div>
        </div>

        {/* Tabs Headers Panel */}
        <div className="flex border-b border-slate-100 mt-6 relative z-10 overflow-x-auto no-scrollbar">
          {(["overview", "itinerary", "inclusions", "reviews"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 min-w-[85px] py-3 text-center text-xs font-bold uppercase tracking-wider relative transition-colors cursor-pointer capitalize ${
                activeTab === tab ? "text-primary-brand" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <span>{tab}</span>
              {activeTab === tab && (
                <div className="absolute bottom-0 inset-x-0 h-0.5 bg-primary-brand rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content Panels area */}
        <div className="mt-5 text-sm leading-relaxed text-slate-600">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-500 leading-relaxed font-sans">
                {trip.description}
              </p>

              {/* Highlights vertically list */}
              {trip.highlights && trip.highlights.length > 0 && (
                <div className="space-y-3.5 mt-5">
                  <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">Major Activity Highlights</h3>
                  
                  {trip.highlights.map((hlt, hidx) => (
                    <div key={hidx} className="flex gap-4 bg-slate-50 border border-slate-100 p-3.5 rounded-2xl">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                        {hlt.icon === "Leaf" && <Star className="w-5 h-5 text-emerald-600 animate-pulse" />}
                        {hlt.icon === "Waves" && <Award className="w-5 h-5 text-sky-600" />}
                        {hlt.icon === "Compass" && <Calendar className="w-5 h-5 text-amber-600" />}
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-900">{hlt.title}</h4>
                        <p className="text-[11px] text-slate-500 leading-normal mt-1">{hlt.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ITINERARY */}
          {activeTab === "itinerary" && (
            <div className="space-y-5">
              {trip.itinerary && trip.itinerary.length > 0 ? (
                trip.itinerary.map((dayPlan, dayIdx) => (
                  <div key={dayIdx} className="relative pl-6 pb-2 border-l border-slate-150 last:border-transparent">
                    {/* timeline node bullet */}
                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-primary-brand border-2 border-white ring-2 ring-primary-brand/30" />
                    
                    <h3 className="text-xs font-black uppercase text-primary-brand tracking-widest leading-none">Day {dayPlan.day}</h3>
                    <h4 className="text-sm font-black text-slate-900 mt-1 font-display leading-tight">{dayPlan.title}</h4>
                    
                    <ul className="mt-2.5 space-y-2">
                      {dayPlan.activities.map((act, actIdx) => (
                        <li key={actIdx} className="flex gap-2 text-[11px] font-medium leading-relaxed font-sans text-slate-500">
                          <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-slate-400">
                  <Info className="w-8 h-8 mx-auto text-slate-300 mb-1" />
                  <p className="text-xs font-medium">Standard 2-Day itinerary automatically applied at booking confirmation.</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: INCLUSIONS */}
          {activeTab === "inclusions" && (
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase text-slate-800 tracking-wider">What's Included</h3>
              <ul className="space-y-2.5">
                {trip.inclusions.map((incl, incIdx) => (
                  <li key={incIdx} className="flex items-center gap-2.5 text-xs text-slate-600 font-bold">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>{incl}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-sky-50 rounded-2xl p-3.5 mt-5 border border-sky-100 flex gap-3 text-sky-800 text-[11px]">
                <Info className="w-5 h-5 shrink-0 text-sky-600" />
                <p className="leading-normal font-medium">Flights and premium optional private jeep treks aren't included from base city. Travel Desk can organize customization bookings easily.</p>
              </div>
            </div>
          )}

          {/* TAB 4: REVIEWS */}
          {activeTab === "reviews" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <p className="text-2xl font-black text-slate-900 font-display">4.9 ★</p>
                  <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">Out of {trip.reviewCount} customer reviews</p>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-primary-brand text-white px-2.5 py-1 rounded-full text-[10px] font-bold">100% Vouched</span>
                </div>
              </div>

              {trip.reviews && trip.reviews.length > 0 ? (
                trip.reviews.map((rev, revIdx) => (
                  <div key={revIdx} className="bg-slate-50 border border-slate-100 rounded-xl p-3.5">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2.5">
                        <img src={rev.avatar} alt={rev.author} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">{rev.author}</p>
                          <p className="text-[9px] text-slate-400 font-medium">{rev.date}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-amber-500">★ {rev.rating}</span>
                    </div>
                    <p className="text-[11px] font-medium leading-relaxed font-sans text-slate-500">"{rev.comment}"</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-slate-400">
                  <User className="w-8 h-8 mx-auto text-slate-300 mb-1" />
                  <p className="text-xs font-medium">No direct reviews loaded yet. Be the first to review after checkout!</p>
                </div>
              )}
            </div>
          )}

        </div>
      </div> {/* End Left Column */}

      {/* Right Column: Sticky desktop sidebar (Only shown on lg screens) */}
      <div className="hidden lg:block lg:col-span-1">
        <div className="sticky top-6 bg-slate-50 border border-slate-150 rounded-2xl p-6 shadow-premium-soft space-y-6">
          <div>
            <h3 className="text-xs font-black text-slate-900 font-display uppercase tracking-widest mb-1">Book This Stay</h3>
            <p className="text-[10px] text-slate-450 font-bold uppercase tracking-wider">Instant confirmation. Secure checkout.</p>
          </div>

          {/* Date Slots */}
          <div className="space-y-2">
            <p className="text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">Select Departure Dates</p>
            <div className="grid grid-cols-1 gap-2">
              {travelDates.map((dateObj, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedDateIndex(idx)}
                  className={`h-12 border rounded-xl p-3 flex justify-between items-center text-left transition-colors cursor-pointer ${
                    selectedDateIndex === idx 
                      ? "border-primary-brand bg-primary-brand/5 text-primary-brand" 
                      : "bg-white border-slate-150 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <div>
                    <p className="text-[11px] font-black leading-none">{dateObj.start} - {dateObj.end}</p>
                    <p className="text-[9px] text-slate-450 font-bold uppercase tracking-wider mt-1">Confirmed Slot</p>
                  </div>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                    selectedDateIndex === idx ? "border-primary-brand bg-primary-brand text-white" : "border-slate-300 bg-white"
                  }`}>
                    {selectedDateIndex === idx && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Traveler selection */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <p className="text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">Travelers count</p>
              <span className="text-[10px] font-black text-primary-brand bg-primary-brand/5 px-2.5 py-1 rounded-full">{travelers} {travelers > 1 ? "Travelers" : "Traveler"}</span>
            </div>
            
            <div className="flex items-center justify-between border border-slate-150 h-12 px-4 rounded-xl bg-white shadow-premium-soft">
              <span className="text-xs font-bold text-slate-600">Adults</span>
              <div className="flex gap-4 items-center">
                <button
                  onClick={() => setTravelers(v => Math.max(1, v - 1))}
                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center outline-none active:scale-95 cursor-pointer transition-colors"
                >
                  <Minus className="w-3.5 h-3.5 stroke-[3]" />
                </button>
                <span className="text-xs font-black text-slate-900 leading-none w-4 text-center">{travelers}</span>
                <button
                  onClick={() => setTravelers(v => Math.min(10, v + 1))}
                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center outline-none active:scale-95 cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[3]" />
                </button>
              </div>
            </div>
          </div>

          {/* Promo details */}
          {claimedPromo && (
            <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-150 text-emerald-800 text-[10px] font-bold flex gap-2 items-center">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>20% Holiday Discount Applied!</span>
            </div>
          )}

          {/* Total Price Calculator */}
          <div className="border-t border-slate-200 pt-4">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Total Price Calculated</p>
                <p className="text-xl font-black text-slate-950 font-display mt-0.5">
                  {calculatePrice(trip.price)}
                </p>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-right">Taxes included</p>
            </div>

            <button
              disabled={isLoading}
              onClick={handleBookSubmit}
              className="w-full h-12 bg-primary-container text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-primary-brand-dark cursor-pointer disabled:opacity-50 active:scale-[0.99] shadow-md hover:shadow-lg transition-all"
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Confirm Booking Now</span>
                  <ChevronLeft className="w-4.5 h-4.5 -rotate-185" />
                </>
              )}
            </button>
          </div>
        </div>
      </div> {/* End Right Column */}

    </div> {/* End Column Grid */}
  </div> {/* End Wrapper Overlap Box */}

  {/* 3. Sticky Action booking bar at bottom (Only shown on mobile/tablet) */}
  <div className="absolute bottom-0 inset-x-0 h-20 bg-white/90 backdrop-blur-md border-t border-slate-150 px-5 flex lg:hidden items-center justify-between gap-4 z-40">
        <button
          onClick={() => {
            const msg = prompt("Ask Micro Trips Support about this trip:", "Hi Sandra! Is there an option for premium tea plucking guide on day 1?");
            if (msg) alert("Thanks! Micro travel assistant will reply to your email in 5 minutes.");
          }}
          className="w-12 h-12 rounded-2xl border border-slate-150 hover:bg-slate-50 flex items-center justify-center cursor-pointer active:scale-95 shrink-0 outline-none"
        >
          <MessageSquare className="w-5 h-5 text-slate-600 animate-pulse" />
        </button>

        <button
          onClick={() => setShowBookingSheet(true)}
          className="flex-1 h-12 bg-primary-container text-white text-xs font-bold rounded-2xl shadow-lg shadow-blue-500/10 flex items-center justify-center gap-2 hover:bg-primary-brand-dark active:scale-[0.99] transition-all cursor-pointer"
        >
          <span>Book Now</span>
          <ChevronLeft className="w-4.5 h-4.5 -rotate-185" />
        </button>
      </div>

      {/* 4. Bottom Sheet Booking configurator */}
      {showBookingSheet && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end justify-center">
          <div className="absolute inset-0" onClick={() => setShowBookingSheet(false)} />
          
          <div className="bg-white rounded-t-[36px] w-full max-w-sm max-h-[85vh] overflow-y-auto p-5 pb-8 relative z-10 shadow-2xl border-t border-slate-100 flex flex-col justify-between">
            {/* Header notch line */}
            <div className="w-12 h-1.5 bg-slate-150 rounded-full mx-auto mb-4 cursor-pointer" onClick={() => setShowBookingSheet(false)} />

            <div>
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-sm font-extrabold text-slate-950 font-display">Configure Booking</h2>
                <button 
                  onClick={() => setShowBookingSheet(false)}
                  className="text-xs font-bold text-slate-400 hover:text-slate-600 outline-none"
                >
                  Close
                </button>
              </div>

              {/* Step 1 Date Options */}
              <div className="space-y-2 mb-4">
                <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Select Dates</p>
                <div className="grid grid-cols-1 gap-2">
                  {travelDates.map((dateObj, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedDateIndex(idx)}
                      className={`h-12 border border-slate-150 rounded-xl p-3 flex justify-between items-center text-left ${
                        selectedDateIndex === idx ? "border-primary-brand bg-blue-50/40" : "bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div>
                        <p className="text-[11px] font-extrabold text-slate-900 leading-none">{dateObj.start} - {dateObj.end}</p>
                        <p className="text-[9px] text-slate-400 font-medium mt-1">Confirmed Departure slots</p>
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedDateIndex === idx ? "border-primary-brand bg-primary-brand" : "border-slate-300"}`}>
                        {selectedDateIndex === idx && <Check className="w-2.5 h-2.5 text-white" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2 Travelers count */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Number of Travelers</p>
                  <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">{travelers} {travelers > 1 ? "Travelers" : "Traveler"}</span>
                </div>
                <div className="flex items-center justify-between border border-slate-150 h-12 px-4 rounded-xl bg-slate-50">
                  <span className="text-xs font-semibold text-slate-600">Adults (Standard pricing)</span>
                  <div className="flex gap-4 items-center">
                    <button
                      onClick={() => setTravelers(v => Math.max(1, v - 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 flex items-center justify-center outline-none hover:bg-slate-50 active:scale-95"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-black text-slate-900 leading-none w-4 text-center">{travelers}</span>
                    <button
                      onClick={() => setTravelers(v => Math.min(10, v + 1))}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-600 flex items-center justify-center outline-none hover:bg-slate-50 active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Promo code Claim notification feedback */}
              {claimedPromo && (
                <div className="bg-amber-50 rounded-xl p-3 border border-amber-150 text-amber-800 text-[10px] font-bold mb-4 flex gap-2 items-center">
                  <Check className="w-4 h-4 text-amber-600" />
                  <span>20% OFF coupon applied to transaction! Save huge card costs.</span>
                </div>
              )}
            </div>

            {/* Total calculation with button */}
            <div className="border-t border-slate-100 pt-4 mt-2">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-[9px] uppercase font-bold text-slate-400">Total Price Calculated</p>
                  <p className="text-lg font-black text-slate-950 font-display mt-0.5">
                    {calculatePrice(trip.price)}
                  </p>
                </div>
                <p className="text-[11px] text-slate-400 font-semibold">Taxes & fees included</p>
              </div>

              <button
                disabled={isLoading}
                onClick={handleBookSubmit}
                className="w-full h-12 bg-primary-container text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-primary-brand-dark cursor-pointer disabled:opacity-50 active:scale-[0.99] shadow-sm"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Confirm Booking</span>
                    <ChevronLeft className="w-4.5 h-4.5 -rotate-185" />
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
