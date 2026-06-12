import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Home, Compass, Heart, CalendarDays, User, Ticket, 
  Wifi, Signal, Battery, Smartphone, Maximize2, Minimize2, 
  Info, Sparkles, Languages, RefreshCw, Sun, Moon 
} from "lucide-react";

// Components Imports
import Onboarding from "./components/Onboarding";
import Login from "./components/Login";
import ExploreDashboard from "./components/ExploreDashboard";
import TripDetail from "./components/TripDetail";
import BookingConfirmed from "./components/BookingConfirmed";
import Wishlist from "./components/Wishlist";
import BookingsList from "./components/BookingsList";
import UserProfile from "./components/UserProfile";
import Deals from "./components/Deals";

// Types & Data
import { ActiveScreen, Booking, Trip } from "./types";
import { TRIPS } from "./data";

export default function App() {
  // --- Global Storage & Persistence State ---
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>(() => {
    const saved = localStorage.getItem("microtrips_screen");
    if (saved) return saved as ActiveScreen;
    return "onboarding"; // Default entry point
  });

  const [loggedInEmail, setLoggedInEmail] = useState<string | null>(() => {
    return localStorage.getItem("microtrips_user") || null;
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem("microtrips_wishlist");
    return saved ? JSON.parse(saved) : ["valley-escape", "coastal-charm", "alpine-retreat"]; // Preset wishlists from screen image
  });

  // Seeds 2 historic bookings to mimic the Bookings tab from the user's request
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem("microtrips_bookings");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "b1",
        tripId: "coastal-charm",
        tripTitle: "Amalfi Coast Getaway",
        tripImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=300",
        tripLocation: "Amalfi Coast, Italy",
        dateFrom: "Oct 12, 2025",
        dateTo: "Oct 15, 2025",
        travelers: 2,
        amountPaid: 74000,
        status: "Upcoming" as const,
        bookingCode: "MT-88291"
      },
      {
        id: "b2",
        tripId: "alpine-retreat",
        tripTitle: "Swiss Alps Retreat",
        tripImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=300",
        tripLocation: "Grindelwald, Switzerland",
        dateFrom: "Nov 04, 2025",
        dateTo: "Nov 07, 2025",
        travelers: 1,
        amountPaid: 69720,
        status: "Upcoming" as const,
        bookingCode: "MT-90124"
      }
    ];
  });

  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(() => {
    const saved = localStorage.getItem("microtrips_selected_id");
    if (saved) {
      return TRIPS.find(t => t.id === saved) || null;
    }
    return null;
  });

  const [latestBooking, setLatestBooking] = useState<any>(() => {
    const saved = localStorage.getItem("microtrips_latest_booking");
    return saved ? JSON.parse(saved) : null;
  });

  // Global Settings State
  const [currency, setCurrency] = useState<"₹" | "$">("₹");
  const [claimedPromo, setClaimedPromo] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // UX Simulator preferences
  const [isSimulatorMode, setIsSimulatorMode] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth >= 1024;
    }
    return true;
  });
  const [localTime, setLocalTime] = useState("");

  // Auto-adapt simulator mode when screen size changes
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSimulatorMode(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Track state changes to localStorage
  useEffect(() => {
    localStorage.setItem("microtrips_screen", activeScreen);
  }, [activeScreen]);

  useEffect(() => {
    if (loggedInEmail) {
      localStorage.setItem("microtrips_user", loggedInEmail);
    } else {
      localStorage.removeItem("microtrips_user");
    }
  }, [loggedInEmail]);

  useEffect(() => {
    localStorage.setItem("microtrips_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("microtrips_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (selectedTrip) {
      localStorage.setItem("microtrips_selected_id", selectedTrip.id);
    } else {
      localStorage.removeItem("microtrips_selected_id");
    }
  }, [selectedTrip]);

  useEffect(() => {
    if (latestBooking) {
      localStorage.setItem("microtrips_latest_booking", JSON.stringify(latestBooking));
    } else {
      localStorage.removeItem("microtrips_latest_booking");
    }
  }, [latestBooking]);

  // Real-time ticking Clock inside simulated status bar
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setLocalTime(`${hours}:${minutes} ${ampm}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- Handlers ---
  const handleToggleWishlist = (tripId: string) => {
    setWishlist(prev => 
      prev.includes(tripId) ? prev.filter(id => id !== tripId) : [...prev, tripId]
    );
  };

  const handleApplyPromo = (code: string) => {
    if (code === "MICRO20") {
      setClaimedPromo(true);
    }
  };

  const handleBookingConfirm = (details: any) => {
    const newBooking: Booking = {
      id: `b-${Date.now()}`,
      tripId: details.tripId,
      tripTitle: details.tripTitle,
      tripImage: details.tripImage,
      tripLocation: details.tripLocation,
      dateFrom: details.dateFrom,
      dateTo: details.dateTo,
      travelers: details.travelers,
      amountPaid: details.amountPaid,
      status: "Upcoming" as const,
      bookingCode: details.bookingCode
    };

    setBookings(prev => [newBooking, ...prev]);
    setLatestBooking(newBooking);
    setActiveScreen("confirmed");
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev => 
      prev.map(b => b.id === bookingId ? { ...b, status: "Cancelled" as const } : b)
    );
  };

  const handleLogout = () => {
    setLoggedInEmail(null);
    setActiveScreen("login");
  };

  const handleOnboardingComplete = () => {
    if (loggedInEmail) {
      setActiveScreen("home");
    } else {
      setActiveScreen("login");
    }
  };

  const handleLoginSuccess = (email: string) => {
    setLoggedInEmail(email);
    setActiveScreen("home");
  };

  const selectTripDetail = (tripId: string) => {
    const trip = TRIPS.find(t => t.id === tripId);
    if (trip) {
      setSelectedTrip(trip);
      setActiveScreen("detail");
    }
  };

  const navigateTab = (screenName: "home" | "explore" | "wishlist" | "bookings" | "profile" | "deals") => {
    setActiveScreen(screenName as ActiveScreen);
  };

  // Quick reset helper to return app to original onboarding preset state
  const resetSimulatorData = () => {
    localStorage.clear();
    setLoggedInEmail(null);
    setWishlist(["valley-escape", "coastal-charm", "alpine-retreat"]);
    setBookings([
      {
        id: "b1",
        tripId: "coastal-charm",
        tripTitle: "Amalfi Coast Getaway",
        tripImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=300",
        tripLocation: "Amalfi Coast, Italy",
        dateFrom: "Oct 12, 2025",
        dateTo: "Oct 15, 2025",
        travelers: 2,
        amountPaid: 74000,
        status: "Upcoming" as const,
        bookingCode: "MT-88291"
      },
      {
        id: "b2",
        tripId: "alpine-retreat",
        tripTitle: "Swiss Alps Retreat",
        tripImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=300",
        tripLocation: "Grindelwald, Switzerland",
        dateFrom: "Nov 04, 2025",
        dateTo: "Nov 07, 2025",
        travelers: 1,
        amountPaid: 69720,
        status: "Upcoming" as const,
        bookingCode: "MT-90124"
      }
    ]);
    setLatestBooking(null);
    setSelectedTrip(null);
    setActiveCategory("All");
    setClaimedPromo(false);
    setActiveScreen("onboarding");
  };

  return (
    <div className="min-h-screen bg-[#f3f5f9] text-slate-800 flex flex-col md:flex-row items-stretch justify-stretchy overflow-x-hidden select-none font-sans">
      
      {/* LEFT ACCENT DISPLAY SIDEBAR (For Desktop Precision Viewports) */}
      <div className="hidden lg:flex flex-col justify-between w-80 shrink-0 bg-white border-r border-slate-150 p-6 shadow-sm select-none">
        
        {/* Logo brand */}
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-brand to-primary-container text-white flex items-center justify-center shadow-lg">
              <Compass className="w-5.5 h-5.5 animate-spin duration-[8000ms]" />
            </div>
            <div>
              <h2 className="text-base font-black tracking-tight text-slate-900 font-display">Micro Trips Workspace</h2>
              <p className="text-[10px] text-slate-450 uppercase font-bold tracking-wider leading-none">Crafted Preview Dashboard</p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 text-xs font-semibold space-y-2.5">
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Current Simulator User</p>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-slate-700 font-extrabold">{loggedInEmail ? loggedInEmail : "Sandy Guest Mode"}</span>
              </div>
            </div>

            {/* Simulated Live states card */}
            <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 text-xs font-semibold text-slate-600 space-y-3">
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Mock Live State</p>
              <div className="flex justify-between">
                <span>Wishlist items:</span>
                <span className="text-slate-900 font-extrabold">{wishlist.length} saved</span>
              </div>
              <div className="flex justify-between">
                <span>Bookings placed:</span>
                <span className="text-emerald-700 font-extrabold">{bookings.length} active</span>
              </div>
              <div className="flex justify-between">
                <span>Applied Discount:</span>
                <span className="text-purple-700 font-extrabold">{claimedPromo ? "Claimed 20%" : "No Active Promo"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global toggler panels */}
        <div className="space-y-3 pt-6 border-t border-slate-150">
          <p className="text-[9px] uppercase font-extrabold tracking-widest text-slate-400">Framework Controls</p>
          
          <button
            onClick={() => setIsSimulatorMode(!isSimulatorMode)}
            className="w-full h-11 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl flex items-center justify-between px-3 text-xs font-bold text-slate-700 cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-slate-450" />
              <span>{isSimulatorMode ? "Expanded Fullscreen" : "Mobile Mockup View"}</span>
            </div>
            {isSimulatorMode ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={resetSimulatorData}
            className="w-full h-11 bg-red-50 hover:bg-red-100 border border-red-100 hover:border-red-200 text-red-650 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider cursor-pointer"
            title="Wipe LocalStorage and reset"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo Stays</span>
          </button>

          <div className="flex items-center gap-1.5 justify-center py-2 text-[10px] text-slate-400 font-medium">
            <Info className="w-3.5 h-3.5" />
            <span>Supports fully persistent user flow data!</span>
          </div>
        </div>
      </div>

      {/* MAIN LAYOUT CANVAS BOX */}
      <div className={`flex-1 flex flex-col items-center justify-center select-none relative z-10 min-h-screen transition-all ${
        isSimulatorMode ? "p-4 md:p-6 bg-[#f3f5f9]" : "p-0 lg:p-6 bg-[#f3f5f9]"
      }`}>
        
        {/* Smartphone casing mockup conditional wrapper */}
        <div 
          className={`relative bg-white w-full transition-all duration-300 flex flex-col justify-between ${
            isSimulatorMode 
              ? "max-w-[420px] h-[852px] rounded-[44px] shadow-2xl border-[11px] border-slate-900 overflow-hidden" 
              : "w-full h-screen lg:h-[85vh] lg:max-w-7xl lg:rounded-3xl lg:shadow-xl overflow-hidden"
          }`}
        >
          {/* Mock dynamic notch and simulated status bar */}
          {isSimulatorMode && (
            <div className="h-10 bg-white border-b border-slate-50 px-6 pt-1 flex justify-between items-center select-none text-[11px] font-black text-slate-900 z-50 shrink-0">
              {/* Left ticking clock */}
              <span className="font-sans leading-none">{localTime}</span>
              
              {/* Middle simulated speaker pill notch */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-28 h-5.5 bg-black rounded-full flex items-center justify-end px-3">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
              </div>

              {/* Right signals */}
              <div className="flex items-center gap-1.5 shrink-0">
                <Signal className="w-3.5 h-3.5 text-slate-700" />
                <Wifi className="w-3.5 h-3.5 text-slate-700" />
                <Battery className="w-3.5 h-3.5 text-slate-850 stroke-[1.5]" />
              </div>
            </div>
          )}

          {/* MAIN SCREEN TRANSITIONS */}
          <div className="flex-1 relative overflow-hidden bg-slate-50">
            <AnimatePresence mode="wait">
              {activeScreen === "onboarding" && (
                <motion.div
                  key="onboarding"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10"
                >
                  <Onboarding onComplete={handleOnboardingComplete} />
                </motion.div>
              )}

              {activeScreen === "login" && (
                <motion.div
                  key="login"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10"
                >
                  <Login onLoginSuccess={handleLoginSuccess} />
                </motion.div>
              )}

              {/* DASHBOARD TAB SEGMENTS */}
              {activeScreen === "home" && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10"
                >
                  <ExploreDashboard 
                    trips={TRIPS}
                    wishlist={wishlist}
                    onToggleWishlist={handleToggleWishlist}
                    onSelectTrip={selectTripDetail}
                    onNavigateToTab={navigateTab}
                    currency={currency}
                    onApplyPromoCode={handleApplyPromo}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                  />
                </motion.div>
              )}

              {activeScreen === "explore" && (
                <motion.div
                  key="explore"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10"
                >
                  {/* Reuse dashboard with active triggers for exploring */}
                  <ExploreDashboard 
                    trips={TRIPS}
                    wishlist={wishlist}
                    onToggleWishlist={handleToggleWishlist}
                    onSelectTrip={selectTripDetail}
                    onNavigateToTab={navigateTab}
                    currency={currency}
                    onApplyPromoCode={handleApplyPromo}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                  />
                </motion.div>
              )}

              {activeScreen === "wishlist" && (
                <motion.div
                  key="wishlist"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10"
                >
                  <Wishlist 
                    wishlistIds={wishlist}
                    trips={TRIPS}
                    onToggleWishlist={handleToggleWishlist}
                    onSelectTrip={selectTripDetail}
                    onExploreMore={() => navigateTab("home")}
                    currency={currency}
                  />
                </motion.div>
              )}

              {activeScreen === "bookings" && (
                <motion.div
                  key="bookings"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10"
                >
                  <BookingsList 
                    bookings={bookings}
                    currency={currency}
                    onCancelBooking={handleCancelBooking}
                    onExploreMore={() => navigateTab("home")}
                  />
                </motion.div>
              )}

              {activeScreen === "profile" && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10"
                >
                  <UserProfile 
                    userEmail={loggedInEmail || "sandrasayaji15@gmail.com"}
                    currency={currency}
                    onCurrencyToggle={() => setCurrency(prev => prev === "₹" ? "$" : "₹")}
                    onLogout={handleLogout}
                  />
                </motion.div>
              )}

              {activeScreen === "deals" && (
                <motion.div
                  key="deals"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10"
                >
                  <Deals 
                    currency={currency} 
                    onApplyPromoCode={handleApplyPromo} 
                    onExploreMore={() => navigateTab("home")} 
                  />
                </motion.div>
              )}

              {/* AUXILIARY DETAILED ROUTES */}
              {activeScreen === "detail" && selectedTrip && (
                <motion.div
                  key="detail"
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -100, opacity: 0 }}
                  className="absolute inset-0 z-20"
                >
                  <TripDetail 
                    trip={selectedTrip}
                    isWishlisted={wishlist.includes(selectedTrip.id)}
                    onToggleWishlist={() => handleToggleWishlist(selectedTrip.id)}
                    onBack={() => {
                      setSelectedTrip(null);
                      // fallback safety to home or previous active page
                      setActiveScreen("home");
                    }}
                    onConfirmBooking={handleBookingConfirm}
                    currency={currency}
                    claimedPromo={claimedPromo}
                  />
                </motion.div>
              )}

              {activeScreen === "confirmed" && latestBooking && (
                <motion.div
                  key="confirmed"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.05, opacity: 0 }}
                  className="absolute inset-0 z-30"
                >
                  <BookingConfirmed 
                    booking={latestBooking}
                    onViewTrips={() => {
                      setLatestBooking(null);
                      setActiveScreen("bookings");
                    }}
                    currency={currency}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* PERSISTENT TAB BAR FOOTER (Only shown when not in onboarding, login or confirmed screen) */}
          {activeScreen !== "onboarding" && activeScreen !== "login" && activeScreen !== "confirmed" && (
            <div className="h-16 bg-white border-t border-slate-150 z-40 relative bottom-0 shrink-0 select-none shadow shadow-slate-150">
              <div className="max-w-md mx-auto h-full px-6 flex justify-between items-center">
                
                {/* Home Tab Button */}
                <button
                  onClick={() => navigateTab("home")}
                  className={`flex flex-col items-center justify-center shrink-0 w-12 transition-colors cursor-pointer outline-none ${
                    activeScreen === "home" ? "text-primary-brand" : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Home className="w-5 h-5" />
                  <span className="text-[10px] font-bold mt-1">Home</span>
                </button>

                {/* Deals Tab Button */}
                <button
                  onClick={() => navigateTab("deals")}
                  className={`flex flex-col items-center justify-center shrink-0 w-12 transition-colors cursor-pointer outline-none ${
                    activeScreen === "deals" ? "text-primary-brand" : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Compass className="w-5 h-5 animate-pulse" />
                  <span className="text-[10px] font-bold mt-1">Explore</span>
                </button>

                {/* Wishlist Tab Button */}
                <button
                  onClick={() => navigateTab("wishlist")}
                  className={`flex flex-col items-center justify-center shrink-0 w-12 transition-colors cursor-pointer outline-none relative ${
                    activeScreen === "wishlist" ? "text-primary-brand" : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  <span className="text-[10px] font-bold mt-1">Wishlist</span>
                  {wishlist.length > 0 && (
                    <span className="absolute top-1 right-2 w-2 h-2 bg-red-600 rounded-full border border-white" />
                  )}
                </button>

                {/* Bookings Tab Button */}
                <button
                  onClick={() => navigateTab("bookings")}
                  className={`flex flex-col items-center justify-center shrink-0 w-12 transition-colors cursor-pointer outline-none relative ${
                    activeScreen === "bookings" ? "text-primary-brand" : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Ticket className="w-5 h-5" />
                  <span className="text-[10px] font-bold mt-1">Bookings</span>
                  {bookings.filter(b => b.status === "Upcoming").length > 0 && (
                    <span className="absolute top-1 right-2 w-4 h-4 rounded-full bg-emerald-500 text-[8px] font-black text-white flex items-center justify-center border border-white leading-none">
                      {bookings.filter(b => b.status === "Upcoming").length}
                    </span>
                  )}
                </button>

                {/* Profile Tab Button */}
                <button
                  onClick={() => navigateTab("profile")}
                  className={`flex flex-col items-center justify-center shrink-0 w-12 transition-colors cursor-pointer outline-none ${
                    activeScreen === "profile" ? "text-primary-brand" : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span className="text-[10px] font-bold mt-1">Profile</span>
                </button>

              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
