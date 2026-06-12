import { useState } from "react";
import { 
  User, CreditCard, Heart, BellOff, HelpCircle, Settings, LogOut, 
  ChevronRight, BadgeCheck, Camera, Check, Award, RefreshCw 
} from "lucide-react";

interface UserProfileProps {
  userEmail: string;
  currency: "₹" | "$";
  onCurrencyToggle: () => void;
  onLogout: () => void;
}

export default function UserProfile({ userEmail, currency, onCurrencyToggle, onLogout }: UserProfileProps) {
  const [userName, setUserName] = useState("Sandra Johnson");
  const [avatar, setAvatar] = useState("https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300");
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(userName);
  const [showCards, setShowCards] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const saveProfile = () => {
    setUserName(tempName);
    setIsEditing(false);
    triggerToast();
  };

  const triggerToast = () => {
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 2000);
  };

  const avatarsList = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300"
  ];

  return (
    <div className="w-full h-full pb-20 overflow-y-auto no-scrollbar bg-slate-50">
      {/* Dynamic Toast Notification */}
      {showSuccessToast && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-gray-900/95 text-white text-xs px-4 py-3 rounded-full shadow-lg z-50 flex items-center gap-2 border border-white/10">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>Profile configuration updated!</span>
        </div>
      )}

      {/* Hero Avatar Header Segment */}
      <div className="bg-white px-5 pt-8 pb-6 border-b border-slate-100 flex flex-col items-center text-center">
        <div className="relative group">
          <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-sky-500 via-purple-500 to-emerald-500 shadow-lg relative">
            <img
              src={avatar}
              alt="Sandra Avatar"
              className="w-full h-full object-cover rounded-full border-4 border-white"
              referrerPolicy="no-referrer"
            />
          </div>
          <button 
            onClick={() => setIsEditing(true)}
            className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-primary-container text-white border-2 border-white flex items-center justify-center hover:bg-primary-brand-dark active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-3">
          <div className="flex items-center justify-center gap-1.5">
            <h2 className="text-xl font-extrabold text-slate-950 font-display tracking-tight">
              {userName}
            </h2>
            <div className="relative group">
              <BadgeCheck className="w-5 h-5 text-primary-brand fill-blue-50 cursor-help" />
            </div>
          </div>
          
          <div className="inline-flex items-center gap-1 mt-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-150 text-[10px] uppercase font-bold tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Premium Traveler</span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-1 bg-slate-50 border border-slate-150 rounded-2xl p-4 mt-5 w-full max-w-sm">
          <div className="text-center border-r border-slate-200">
            <p className="text-lg font-black text-slate-900 font-display">12</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Trips</p>
          </div>
          <div className="text-center border-r border-slate-200">
            <p className="text-lg font-black text-slate-900 font-display">8</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Places</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-black text-emerald-600 font-display">4.9 ★</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Rating</p>
          </div>
        </div>
      </div>

      {/* Expandable Editable Section */}
      {isEditing && (
        <div className="mx-5 my-4 bg-white rounded-2xl border border-slate-150 p-4 shadow-sm">
          <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-3">Edit Credentials</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-1">Your Name</label>
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="w-full h-10 px-3 bg-slate-50 text-xs border border-slate-200 rounded-lg outline-none focus:border-primary-brand"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold tracking-wider text-slate-400 uppercase mb-1">Select Avatar</label>
              <div className="flex gap-2">
                {avatarsList.map((url, idx) => (
                  <button
                    key={idx}
                    onClick={() => setAvatar(url)}
                    className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${avatar === url ? "border-primary-brand scale-105" : "border-transparent"}`}
                  >
                    <img src={url} alt={`Avatar option ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setIsEditing(false)}
                className="flex-1 h-9 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold active:scale-[0.98] transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={saveProfile}
                className="flex-1 h-9 bg-primary-container text-white rounded-lg text-xs font-semibold active:scale-[0.98] transition-all cursor-pointer"
              >
                Save Updates
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Menu Options Group */}
      <div className="mx-5 mt-4 space-y-4">
        {/* Core Settings Card */}
        <div className="bg-white rounded-2xl border border-slate-150 overflow-hidden shadow-sm">
          <div className="divide-y divide-slate-100">
            {/* My Profile Toggle */}
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">My Profile Info</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Verify credentials & images</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </button>

            {/* Payment Methods */}
            <div className="w-full">
              <button 
                onClick={() => setShowCards(!showCards)}
                className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-sky-600 flex items-center justify-center">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Payment Methods</h4>
                    <p className="text-[10px] text-slate-400 font-medium">Linked cards & digital wallets</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 text-slate-300 transform transition-transform ${showCards ? "rotate-95" : ""}`} />
              </button>
              {showCards && (
                <div className="bg-slate-50 px-4 py-3 border-t border-slate-100 space-y-2">
                  <div className="p-3 bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-xl relative overflow-hidden shadow">
                    <div className="absolute top-2 right-2 flex items-center">
                      <span className="text-[9px] font-bold uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded">VISA</span>
                    </div>
                    <p className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold mb-2">Primary Card</p>
                    <p className="text-xs font-mono tracking-widest font-black text-white/90">•••• •••• •••• 4252</p>
                    <div className="flex justify-between items-end mt-4">
                      <div>
                        <p className="text-[7px] uppercase tracking-wider text-slate-400">Cardholder</p>
                        <p className="text-[9px] font-medium uppercase font-sans">{userName}</p>
                      </div>
                      <div>
                        <p className="text-[7px] uppercase tracking-wider text-slate-400">Expires</p>
                        <p className="text-[9px] font-mono">12 / 29</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Currency Converter */}
            <button 
              onClick={onCurrencyToggle}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-bold">
                  {currency}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">System Currency</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Currently using: <span className="text-purple-600 font-bold">{currency === "₹" ? "Indian Rupee (INR)" : "US Dollar (USD)"}</span></p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 bg-purple-50 text-purple-700 px-2.5 py-1 rounded-full text-[10px] font-bold">
                <RefreshCw className="w-3 h-3 animate-spin duration-[4000ms]" />
                <span>Switch</span>
              </div>
            </button>
          </div>
        </div>

        {/* Global Configuration Card */}
        <div className="bg-white rounded-2xl border border-slate-150 overflow-hidden shadow-sm">
          <div className="divide-y divide-slate-100">
            {/* Notifications */}
            <div className="px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <BadgeCheck className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Live notifications</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Receive latest drop alerts</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-10 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container" />
              </label>
            </div>

            {/* Help & Support */}
            <button 
              onClick={() => alert("Connecting to helpful Micro Support travel desk...")}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-teal-50 text-emerald-600 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Help & Support</h4>
                  <p className="text-[10px] text-slate-400 font-medium">24/7 travel desk and FAQs</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </button>

            {/* Settings */}
            <button className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">System Preferences</h4>
                  <p className="text-[10px] text-slate-400 font-medium">App version v2.5.1 (build green)</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </button>
          </div>
        </div>

        {/* LOGOUT */}
        <button
          onClick={onLogout}
          className="w-full px-4 py-4 mt-2 flex items-center justify-center gap-2 hover:bg-red-50 text-red-600 border border-red-150 hover:border-red-200 bg-white rounded-2xl text-xs font-bold cursor-pointer active:scale-[0.99] transition-all duration-150 shadow-sm"
        >
          <LogOut className="w-4.5 h-4.5" />
          <span>Logout Account</span>
        </button>
      </div>
    </div>
  );
}
