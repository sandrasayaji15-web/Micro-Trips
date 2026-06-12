import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Sparkles, MapPin, ArrowRight, Sun, Leaf } from "lucide-react";

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const slides = [
    {
      title: "Discover Hidden Places",
      subtitle: "Find amazing destinations near you. Curated small trips for big memories.",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXT6kMAJwxGcIn1wOey2vq5wCMPRGOB8qd_pm9sgFLb-6jWSGWuZU9w2rNrZ_wDcURVuqLN6wpPWvUzCtXDk2cDWHjDK20AWXyY83kSawMU6BMkY5h532DyiF8NiiGDEmQk664U1WLXPB0WPezz1BVDpHcrw_QcaeywdGMJfBwqjt8oFP_eXcSD19KZaVGjf6hlA2jH_QqWWXDoeE_Wl6cWYj37msjh4DaDuihR2q5DVCiwjl8kDydQQKUq7uF9788clJ-Nacd20g", // compass image from prompt
      accentColor: "text-primary-brand",
      icon: <Compass className="w-5 h-5 text-primary-brand" />
    },
    {
      title: "Hand-Picked Outings",
      subtitle: "Skip tourist traps. Experience local spice plantations, hidden waterfalls, and cottage stays.",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600",
      avatar: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=400",
      accentColor: "text-secondary-brand",
      icon: <Leaf className="w-5 h-5 text-secondary-brand" />
    },
    {
      title: "One-Click Quick Booking",
      subtitle: "Secure instant stays & tickets. Hassle-free automatic cancellation up to 24 hours.",
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=600",
      avatar: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=400",
      accentColor: "text-adventure-orange",
      icon: <Sun className="w-5 h-5 text-adventure-orange" />
    }
  ];

  const handleNext = () => {
    if (currentPage < slides.length - 1) {
      setCurrentPage((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleIndicatorClick = (index: number) => {
    setCurrentPage(index);
  };

  return (
    <div className="relative w-full h-full bg-white overflow-hidden flex flex-col justify-between">
      {/* Background Parallax Hero Image (Asymmetric layout) */}
      <div className="absolute top-0 inset-x-0 h-[62%] overflow-hidden z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentPage}
            src={slides[currentPage].image}
            alt="Adventure background"
            referrerPolicy="no-referrer"
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1.05, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full h-full object-cover origin-center"
          />
        </AnimatePresence>
        {/* Soft elegant gradients to fade to white at lower end and dark on top */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/40 to-transparent z-10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/40 to-transparent z-10" />
      </div>

      {/* Top action overlays */}
      <div className="relative z-10 p-5 pt-7 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center shadow-sm">
            <span className="text-white text-lg font-bold tracking-tight">MT</span>
          </div>
        </div>
        <button
          onClick={onComplete}
          className="text-white text-xs font-semibold px-4 py-2 rounded-full bg-black/25 hover:bg-black/40 backdrop-blur-md active:scale-95 transition-all"
        >
          Skip
        </button>
      </div>

      {/* Primary content area floating above */}
      <div className="relative z-10 flex flex-col items-center text-center px-5 pb-9 bg-white rounded-t-[32px] shadow-2xl mt-auto pt-7 border-t border-gray-100">
        {/* Decorative thin accent line */}
        <div className="w-16 h-1 w-24 bg-gray-100 rounded-full mb-6 relative overflow-hidden">
          <motion.div
            animate={{ x: currentPage * 32 }}
            className={`w-8 h-full rounded-full ${
              currentPage === 0
                ? "bg-primary-brand"
                : currentPage === 1
                ? "bg-secondary-brand"
                : "bg-adventure-orange"
            }`}
          />
        </div>

        {/* Circular Avatar Illustration Block with pulsing border */}
        <div className="relative w-36 h-36 mb-6">
          <div className="absolute inset-0 rounded-full bg-sky-100/60 animate-ping opacity-75" />
          <motion.div
            key={currentPage}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="absolute inset-2 rounded-full overflow-hidden border-4 border-white shadow-lg z-10 bg-slate-100"
          >
            <img
              src={slides[currentPage].avatar}
              alt="Decorative compass"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Dynamic Titles */}
        <div className="space-y-3 max-w-[320px] min-h-[105px]">
          <h1 className="text-2xl font-black text-gray-900 tracking-tight font-display">
            {currentPage === 0 ? (
              <>
                Discover{" "}
                <span className="text-primary-brand text-transparent bg-clip-text bg-gradient-to-r from-primary-brand to-primary-container">
                  Hidden Places
                </span>
              </>
            ) : currentPage === 1 ? (
              <>
                Exquisite{" "}
                <span className="text-secondary-brand text-transparent bg-clip-text bg-gradient-to-r from-secondary-brand to-emerald-700">
                  Local Stays
                </span>
                s
              </>
            ) : (
              <>
                Book Stays in{" "}
                <span className="text-adventure-orange text-transparent bg-clip-text bg-gradient-to-r from-adventure-orange to-amber-500">
                  One Click
                </span>
              </>
            )}
          </h1>
          <p className="text-sm text-gray-500 font-sans tracking-normal leading-relaxed">
            {slides[currentPage].subtitle}
          </p>
        </div>

        {/* Progress Stepper Indicators */}
        <div className="flex gap-2.5 my-6">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleIndicatorClick(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentPage === idx ? "w-7 bg-primary-brand" : "w-2 bg-gray-250 bg-neutral-200"
              }`}
            />
          ))}
        </div>

        {/* Primary CTA */}
        <button
          onClick={handleNext}
          className="group relative w-full h-14 bg-primary-brand text-white rounded-2xl overflow-hidden shadow-md shadow-blue-200/50 hover:bg-primary-brand-dark hover:shadow-lg active:scale-[0.98] transition-all duration-150"
        >
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-10 transition-opacity" />
          <div className="flex items-center justify-center gap-2 relative z-10 font-semibold tracking-wide text-sm">
            <span>{currentPage === slides.length - 1 ? "Get Started" : "Next"}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        {/* Simple Legal Disclaimer */}
        <p className="mt-4 text-[11px] text-gray-400 font-medium">
          By continuing you agree to our{" "}
          <span className="text-gray-600 underline cursor-pointer hover:text-black">
            Terms of Service
          </span>
        </p>
      </div>
    </div>
  );
}
