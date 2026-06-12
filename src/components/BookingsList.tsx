import { useState } from "react";
import { 
  Calendar, MapPin, Receipt, XCircle, ChevronRight, 
  Info, QrCode, AlertTriangle, ShieldCheck, HelpCircle 
} from "lucide-react";
import { Booking } from "../types";

interface BookingsListProps {
  bookings: Booking[];
  currency: "₹" | "$";
  onCancelBooking: (bookingId: string) => void;
  onExploreMore: () => void;
}

export default function BookingsList({
  bookings,
  currency,
  onCancelBooking,
  onExploreMore
}: BookingsListProps) {
  const [activeTab, setActiveTab] = useState<"Upcoming" | "Completed" | "Cancelled">("Upcoming");
  const [selectedTicket, setSelectedTicket] = useState<Booking | null>(null);
  const [showCancelPrompt, setShowCancelPrompt] = useState<string | null>(null);

  const formatPrice = (price: number) => {
    if (currency === "₹") {
      return `₹${Math.round(price).toLocaleString("en-IN")}`;
    } else {
      return `$${Math.round(price / 83)}`;
    }
  };

  // Filter lists based on tab
  const filteredBookings = bookings.filter((b) => b.status === activeTab);

  const handleCancelClick = (bookingId: string) => {
    setShowCancelPrompt(bookingId);
  };

  const confirmCancel = () => {
    if (showCancelPrompt) {
      onCancelBooking(showCancelPrompt);
      setShowCancelPrompt(null);
      alert("Booking successfully cancelled. Refund processed back to primary card.");
    }
  };

  return (
    <div className="w-full h-full pb-20 overflow-y-auto no-scrollbar bg-slate-50 relative">
      
      {/* Header */}
      <div className="bg-white px-5 pt-7 pb-4 border-b border-slate-100">
        <h1 className="text-xl font-black text-slate-950 font-display tracking-tight">
          My Bookings
        </h1>
        <p className="text-[11px] text-slate-400 font-semibold mt-1">
          Keep track of your current and historical micro adventures.
        </p>
      </div>

      {/* Tabs list pills selection */}
      <div className="px-5 mt-4">
        <div className="bg-slate-150 p-1 rounded-xl flex gap-1 bg-neutral-200">
          {(["Upcoming", "Completed", "Cancelled"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === tab ? "bg-white text-slate-950 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Listing elements */}
      <div className="px-5 mt-5">
        {filteredBookings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBookings.map((bk) => (
              <div
                key={bk.id}
                className="bg-white rounded-[24px] border border-slate-150 overflow-hidden shadow-premium-soft p-4 relative"
              >
                {/* Visual Cover snippet */}
                <div className="flex gap-4.5 pb-3 border-b border-slate-100">
                  <img
                    src={bk.tripImage}
                    alt={bk.tripTitle}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-100"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between items-start gap-1">
                      <h3 className="text-xs font-black text-slate-900 font-display leading-tight truncate">
                        {bk.tripTitle}
                      </h3>
                      {/* Active green status pills */}
                      <span className={`inline-flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-full text-[8px] font-bold ${
                        bk.status === "Upcoming" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" :
                        bk.status === "Completed" ? "bg-slate-50 text-slate-500 border" : "bg-red-50 text-red-600 border border-red-100"
                      }`}>
                        <span className={`w-1 h-1 rounded-full ${
                          bk.status === "Upcoming" ? "bg-emerald-500" :
                          bk.status === "Completed" ? "bg-slate-400" : "bg-red-500"
                        }`} />
                        <span>{bk.status === "Upcoming" ? "Confirmed" : bk.status}</span>
                      </span>
                    </div>

                    <p className="text-[10px] text-slate-400 font-semibold mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate">{bk.tripLocation}</span>
                    </p>

                    <div className="flex justify-between items-center mt-2">
                      <p className="text-[10px] text-slate-500 font-bold flex items-center gap-1 shrink-0">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{bk.dateFrom}</span>
                      </p>
                      <span className="text-[8px] font-mono font-bold uppercase text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">
                        #{bk.bookingCode}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sub row prices and action options */}
                <div className="pt-3 flex justify-between items-center">
                  <div>
                    <p className="text-[8px] uppercase tracking-wider font-semibold text-slate-400">Paid amount</p>
                    <p className="text-sm font-black text-slate-950 font-display mt-0.5">{formatPrice(bk.amountPaid)}</p>
                  </div>

                  {bk.status === "Upcoming" ? (
                    <div className="flex gap-2.5">
                      <button
                        onClick={() => handleCancelClick(bk.id)}
                        className="h-9 px-3.5 border border-red-150 text-red-650 hover:bg-red-50 rounded-xl text-[10px] font-black uppercase tracking-wider active:scale-95 transition-all outline-none"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => setSelectedTicket(bk)}
                        className="h-9 px-3.5 bg-primary-container text-white rounded-xl text-[10px] font-black uppercase tracking-wider active:scale-95 transition-all outline-none"
                      >
                        View Ticket
                      </button>
                    </div>
                  ) : bk.status === "Completed" ? (
                    <button
                      onClick={() => alert("Connecting to Travel desk to submit feedback. Tell us about your journey!")}
                      className="h-9 px-3.5 border border-slate-150 hover:bg-slate-50 text-[10px] font-black uppercase tracking-wider rounded-xl outline-none"
                    >
                      Give Feedback
                    </button>
                  ) : (
                    <span className="text-[10px] font-semibold text-slate-450 text-neutral-400">Refund processing complete</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty tab illustration */
          <div className="text-center py-16 bg-white rounded-[24px] border border-dashed border-slate-200 p-6">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto animate-pulse mb-3" />
            <h2 className="text-xs font-black uppercase text-slate-700 tracking-wider">No bookings found</h2>
            <p className="text-[11px] text-slate-400 font-semibold max-w-[200px] mt-1 mx-auto leading-relaxed">
              No active bookings found under your {activeTab.toLowerCase()} list.
            </p>
            <button
              onClick={onExploreMore}
              className="mt-5 inline-flex items-center gap-1.5 bg-primary-brand text-white text-[11px] font-bold h-9 px-4 rounded-xl transition-all cursor-pointer"
            >
              <span>Explore Departures</span>
            </button>
          </div>
        )}
      </div>

      {/* MODAL 1: VIEW TICKET DIALOG */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-5">
          <div className="absolute inset-0" onClick={() => setSelectedTicket(null)} />
          
          <div className="bg-slate-900 rounded-[28px] text-white p-5 w-full max-w-sm relative z-10 shadow-2xl border border-white/10 overflow-hidden">
            {/* Ticket cutout notches on sides */}
            <div className="absolute left-[-10px] top-[48%] w-5 h-5 bg-black/80 rounded-full" />
            <div className="absolute right-[-10px] top-[48%] w-5 h-5 bg-black/80 rounded-full" />

            {/* Header board pass */}
            <div className="pb-4 border-b border-dashed border-white/20 text-center flex justify-between items-center text-xs">
              <span className="font-extrabold uppercase text-primary-fixed tracking-wider">BOARDING PASS</span>
              <button 
                onClick={() => setSelectedTicket(null)}
                className="font-bold text-white/50 hover:text-white"
              >
                Close
              </button>
            </div>

            <div className="pt-4 pb-3 flex justify-between items-start">
              <div>
                <p className="text-[8px] uppercase font-bold tracking-widest text-slate-400">Micro Trip Departures</p>
                <h3 className="text-sm font-extrabold text-white mt-1 font-display leading-tight">{selectedTicket.tripTitle}</h3>
                <p className="text-[10px] text-slate-400 font-semibold mt-1">{selectedTicket.tripLocation}</p>
              </div>
              <div className="text-right">
                <span className="inline-block bg-emerald-500 text-white font-bold px-2 py-0.5 rounded text-[9px] uppercase tracking-wide">CONFIRMED</span>
              </div>
            </div>

            {/* Dash dividing row details */}
            <div className="grid grid-cols-2 gap-y-4 pt-4 pb-5 text-left">
              <div>
                <p className="text-[8px] uppercase tracking-wider font-extrabold text-slate-400">SCHEDULED DATE</p>
                <p className="text-xs font-extrabold mt-0.5 text-white">{selectedTicket.dateFrom}</p>
              </div>
              <div>
                <p className="text-[8px] uppercase tracking-wider font-extrabold text-slate-400">PASSENGER DETAILS</p>
                <p className="text-xs font-extrabold mt-0.5 text-white">Sandra Johnson + {selectedTicket.travelers - 1} guests</p>
              </div>
              <div>
                <p className="text-[8px] uppercase tracking-wider font-extrabold text-slate-400">BOOKING REFERENCE ID</p>
                <p className="text-xs font-mono font-bold tracking-wider text-amber-300 mt-0.5">{selectedTicket.bookingCode}</p>
              </div>
              <div>
                <p className="text-[8px] uppercase tracking-wider font-extrabold text-slate-400">AMOUNT BILLED</p>
                <p className="text-xs font-extrabold mt-0.5 text-white">{formatPrice(selectedTicket.amountPaid)}</p>
              </div>
            </div>

            {/* Cut line dot guides */}
            <div className="my-1.5 border-t border-dashed border-white/10" />

            {/* QR Scan element */}
            <div className="pt-4 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-white p-2.5 rounded-2xl flex items-center justify-center shadow">
                <QrCode className="w-full h-full text-slate-950 stroke-[1.5]" />
              </div>
              <span className="text-[8px] font-mono tracking-widest font-extrabold text-slate-400 uppercase mt-2.5">Scan Code At Cottage CheckIn</span>
            </div>

            <button
              onClick={() => {
                alert("Simulated QR Ticket shared with linked WhatsApp contact!");
                setSelectedTicket(null);
              }}
              className="w-full h-11 bg-white/10 hover:bg-white/20 mt-4 text-xs font-bold rounded-xl active:scale-95 transition-all text-white border border-white/10"
            >
              Share QR to Mobile
            </button>
          </div>
        </div>
      )}

      {/* CONFIRM TICKET CANCELLATION DIALOG OVERLAY */}
      {showCancelPrompt && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-5">
          <div className="bg-white rounded-[24px] p-5 w-full max-w-sm relative z-10 shadow-premium-deep text-slate-900 border border-slate-100">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-4 mx-auto animate-pulse">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-sm font-extrabold text-center text-slate-950 font-display">Cancel Micro Trip?</h3>
            <p className="text-[11px] text-center text-slate-500 mt-2 font-medium leading-relaxed">
              Are you sure you want to cancel your upcoming booking? A full 100% refund of your charges will be compiled immediately back to your VISA card.
            </p>

            <div className="flex gap-2.5 mt-5">
              <button
                onClick={() => setShowCancelPrompt(null)}
                className="flex-1 h-10 bg-slate-100 text-slate-600 text-xs font-bold rounded-xl hover:bg-slate-200 outline-none active:scale-[0.98]"
              >
                No, Keep Trip
              </button>
              <button
                onClick={confirmCancel}
                className="flex-1 h-10 bg-red-600 text-white text-xs font-bold rounded-xl hover:bg-red-700 outline-none active:scale-[0.98]"
              >
                Yes, Cancel Billed
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
