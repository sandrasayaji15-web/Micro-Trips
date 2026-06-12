import { useState } from "react";
import { Check, Download, Clipboard, CheckCircle } from "lucide-react";

interface BookingConfirmedProps {
  booking: {
    tripId: string;
    tripTitle: string;
    tripImage: string;
    tripLocation: string;
    dateFrom: string;
    dateTo: string;
    travelers: number;
    amountPaid: number;
    bookingCode: string;
  };
  onViewTrips: () => void;
  currency: "₹" | "$";
}

export default function BookingConfirmed({ booking, onViewTrips, currency }: BookingConfirmedProps) {
  const [downloading, setDownloading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const formatPrice = (price: number) => {
    if (currency === "₹") {
      return `₹${Math.round(price).toLocaleString("en-IN")}`;
    } else {
      return `$${Math.round(price / 83)}`;
    }
  };

  const downloadTicket = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }, 1500);
  };

  return (
    <div className="w-full h-full pb-9 p-5 flex flex-col items-center justify-between bg-gradient-to-br from-emerald-800 to-green-950 text-white min-h-screen relative overflow-y-auto no-scrollbar">
      
      {/* Toast popup */}
      {showToast && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-white text-slate-900 border border-slate-100 text-[11px] px-4 py-3 rounded-full flex items-center gap-2 shadow-2xl z-50">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span className="font-extrabold">E-Ticket downloaded: {booking.bookingCode}.pdf!</span>
        </div>
      )}

      {/* Success tick sphere */}
      <div className="flex flex-col items-center text-center pt-8 my-auto">
        <div className="relative mb-5">
          <div className="absolute inset-0 rounded-full bg-white/10 animate-ping" />
          <div className="w-20 h-20 rounded-full bg-white text-emerald-800 flex items-center justify-center shadow-premium-deep z-10 relative">
            <Check className="w-10 h-10 stroke-[3]" />
          </div>
        </div>

        <h1 className="text-xl font-black font-display tracking-tight text-white mb-2">
          Booking Confirmed! 🎉
        </h1>
        <p className="text-xs text-emerald-100/80 font-medium max-w-[260px]">
          Your spontaneous escape has been reserved. Safe travels!
        </p>

        {/* Highlight reference booking ID */}
        <div className="mt-5 text-center">
          <p className="text-[9px] uppercase font-bold text-emerald-250/60 tracking-widest">Booking reference code</p>
          <p className="text-base font-black font-mono tracking-wider text-amber-300 mt-0.5">{booking.bookingCode}</p>
        </div>

        {/* Summary Card containment */}
        <div className="bg-white rounded-[24px] text-slate-900 p-4 mt-6 w-full max-w-sm shadow-2xl border border-white/10 text-left">
          <div className="flex gap-3.5 pb-4 border-b border-slate-100">
            <img
              src={booking.tripImage}
              alt={booking.tripTitle}
              className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-100"
            />
            <div className="min-w-0">
              <h2 className="text-xs font-black text-slate-900 font-display leading-tight truncate">
                {booking.tripTitle}
              </h2>
              <p className="text-[10px] text-slate-400 font-semibold mt-1">
                {booking.tripLocation}
              </p>
              <div className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold">
                <span>✓ Active Confirmed</span>
              </div>
            </div>
          </div>

          {/* Configuration grid */}
          <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 pt-4">
            <div>
              <p className="text-[8px] uppercase tracking-wider font-extrabold text-slate-450 text-neutral-400">Scheduled Dates</p>
              <p className="text-[10px] font-extrabold mt-0.5 text-slate-800">{booking.dateFrom}</p>
            </div>
            <div>
              <p className="text-[8px] uppercase tracking-wider font-extrabold text-slate-450 text-neutral-400">Travel Guests</p>
              <p className="text-[10px] font-extrabold mt-0.5 text-slate-800">{booking.travelers} {booking.travelers > 1 ? "Travelers" : "Traveler"}</p>
            </div>
            
            <div className="col-span-2 pt-2.5 border-t border-slate-100 flex justify-between items-center">
              <div>
                <p className="text-[8px] uppercase tracking-wider font-bold text-slate-400">Total Charged Paid</p>
                <p className="text-base font-black text-emerald-600 font-display mt-0.5">
                  {formatPrice(booking.amountPaid)}
                </p>
              </div>
              
              {/* Barcode Mock segment */}
              <div className="flex flex-col items-center">
                <div className="flex gap-0.5 h-6 bg-slate-900 p-1 rounded-sm w-24">
                  <div className="w-1.5 h-full bg-white" />
                  <div className="w-0.5 h-full bg-white" />
                  <div className="w-2 h-full bg-white" />
                  <div className="w-[1px] h-full bg-white" />
                  <div className="w-1 h-full bg-white" />
                  <div className="w-0.5 h-full bg-white" />
                  <div className="w-1.5 h-full bg-white" />
                  <div className="w-0.5 h-full bg-white" />
                  <div className="w-2 h-full bg-white" />
                </div>
                <span className="text-[7px] font-black font-mono text-slate-400 mt-1 uppercase">Ticket Code</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Button lists */}
      <div className="w-full max-w-sm space-y-3 mt-auto relative z-10 pt-6">
        <button
          onClick={downloadTicket}
          disabled={downloading}
          className="w-full h-12 bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-white/30 text-xs font-bold rounded-xl flex items-center justify-center gap-2 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50"
        >
          {downloading ? (
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Download className="w-4 h-4 text-emerald-300" />
              <span>Download E-Ticket PDF</span>
            </>
          )}
        </button>

        <button
          onClick={onViewTrips}
          className="w-full h-12 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 active:scale-[0.99] transition-all cursor-pointer shadow-lg shadow-emerald-950/20"
        >
          <span>View My Bookings</span>
        </button>
      </div>

    </div>
  );
}
