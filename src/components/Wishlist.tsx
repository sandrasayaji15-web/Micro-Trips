import { Heart, Compass, Star, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Trip } from "../types";

interface WishlistProps {
  wishlistIds: string[];
  trips: Trip[];
  onToggleWishlist: (tripId: string) => void;
  onSelectTrip: (tripId: string) => void;
  onExploreMore: () => void;
  currency: "₹" | "$";
}

export default function Wishlist({
  wishlistIds,
  trips,
  onToggleWishlist,
  onSelectTrip,
  onExploreMore,
  currency
}: WishlistProps) {
  // Find trips that are in wishlist
  const wishlistedTrips = trips.filter((t) => wishlistIds.includes(t.id));

  const formatPrice = (price: number) => {
    if (currency === "₹") {
      return `₹${price.toLocaleString("en-IN")}`;
    } else {
      return `$${Math.round(price / 83)}`;
    }
  };

  return (
    <div className="w-full h-full pb-20 overflow-y-auto no-scrollbar bg-slate-50">
      
      {/* Header */}
      <div className="bg-white px-5 pt-7 pb-5 border-b border-slate-100">
        <h1 className="text-xl font-black text-slate-950 font-display tracking-tight">
          Your Wishlist
        </h1>
        <p className="text-[11px] text-slate-400 font-semibold mt-1">
          You have {wishlistedTrips.length} {wishlistedTrips.length === 1 ? "trip" : "trips"} saved for your next spontaneous adventure.
        </p>
      </div>

      {/* Grid List wrapping with motion support */}
      <div className="px-5 mt-5">
        <AnimatePresence mode="popLayout">
          {wishlistedTrips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistedTrips.map((trip) => (
                <motion.div
                  key={trip.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-[24px] border border-slate-150 overflow-hidden shadow-premium-soft p-3 relative"
                >
                  {/* Aspect image tag */}
                  <div className="h-44 rounded-2xl overflow-hidden relative w-full bg-slate-100">
                    <img
                      src={trip.image}
                      alt={trip.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Duration badge pill */}
                    <div className="absolute bottom-3 left-3 bg-primary-brand/90 text-white backdrop-blur-md px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider">
                      {trip.duration}
                    </div>

                    {/* Heart button overlay */}
                    <button
                      onClick={() => onToggleWishlist(trip.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/85 text-red-650 flex items-center justify-center cursor-pointer active:scale-90 shadow"
                    >
                      <Heart className="w-4 h-4 text-red-600 fill-red-600" />
                    </button>
                  </div>

                  {/* Summary labels */}
                  <div className="pt-3 pb-1 flex justify-between items-start gap-2">
                    <div>
                      <h3 className="text-sm font-black text-slate-900 font-display leading-tight">{trip.title}</h3>
                      <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{trip.location}</p>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span className="text-[10px] font-bold text-slate-800">{trip.rating}</span>
                      </div>
                      <p className="text-xs font-black text-primary-brand font-display mt-0.5">
                        {formatPrice(trip.price)}
                      </p>
                    </div>
                  </div>

                  {/* Booking CTA button in wishlist item */}
                  <button
                    onClick={() => onSelectTrip(trip.id)}
                    className="w-full h-10 mt-2 bg-primary-container text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 hover:bg-primary-brand-dark active:scale-[0.99] transition-all cursor-pointer shadow-sm"
                  >
                    <span>Book Now</span>
                  </button>
                </motion.div>
              ))}
            </div>
          ) : (
            /* Empty state */
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 px-6"
            >
              <Compass className="w-12 h-12 text-slate-300 mx-auto animate-pulse mb-3" />
              <h2 className="text-xs font-black uppercase text-slate-700 tracking-wider">Wishlist is empty</h2>
              <p className="text-[11px] text-slate-400 font-semibold max-w-[220px] mx-auto mt-1 leading-relaxed">
                Save amazing hand-picked micro departures. Click the heart icons as you explore.
              </p>
              
              <button
                onClick={onExploreMore}
                className="mt-5 inline-flex items-center gap-1 bg-primary-brand hover:bg-primary-brand-dark text-white text-[11px] font-bold h-9 px-4 rounded-xl transition-all cursor-pointer"
              >
                <span>Browse Trips</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative Footer Explore More Banner card block */}
      <div className="px-5 mt-6">
        <div className="bg-slate-100 border border-slate-200 rounded-[24px] p-5 text-center flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-primary-brand/10 text-primary-brand flex items-center justify-center mb-3">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-800">Found what you need?</h3>
          <p className="text-[11px] text-slate-400 mt-1 max-w-[200px] leading-relaxed font-semibold">
            Keep exploring to find even more unique micro-trip destinations.
          </p>
          <button
            onClick={onExploreMore}
            className="mt-4 h-9 px-4 text-xs font-bold rounded-xl border border-primary-brand hover:bg-primary-brand/5 text-primary-brand transition-all cursor-pointer"
          >
            Explore More
          </button>
        </div>
      </div>

    </div>
  );
}
