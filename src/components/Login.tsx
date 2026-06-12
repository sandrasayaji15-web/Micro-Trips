import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Lock, Eye, EyeOff, Plane, ShieldCheck, Chrome, Apple, ArrowRight } from "lucide-react";

interface LoginProps {
  onLoginSuccess: (userEmail: string) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("alex@example.com");
  const [password, setPassword] = useState("password123");
  const [name, setName] = useState("Sandra Johnson");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) {
      return;
    }
    
    setIsLoading(true);
    // Simulate nice credentials checking & logging in
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(email);
    }, 1000);
  };

  const socialLogin = (provider: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(`${provider.toLowerCase()}User@microtrips.com`);
    }, 800);
  };

  return (
    <div className="relative w-full h-full text-white overflow-hidden flex flex-col justify-end md:justify-center md:items-center min-h-screen md:p-6">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600"
          alt="Login scenic backdrop"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-sky-950/40 to-black/85" />
      </div>

      {/* Top Brand Logo Section */}
      <div className="relative z-10 flex flex-col items-center justify-center pt-10 pb-6 my-auto">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="w-14 h-14 bg-gradient-to-br from-primary-container to-blue-700 rounded-3xl flex items-center justify-center shadow-lg shadow-blue-500/35"
        >
          <Plane className="w-7 h-7 text-white -rotate-45" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-black mt-3 font-display tracking-tight text-white drop-shadow-md text-center"
        >
          Micro Trips
        </motion.h1>
      </div>

      {/* Forms Card */}
      <motion.div
        initial={{ y: 200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="relative z-10 bg-white/95 backdrop-blur-md rounded-t-[36px] md:rounded-[24px] px-6 pt-8 pb-9 text-slate-900 border-t md:border border-white/20 shadow-premium-deep flex flex-col w-full md:max-w-md"
      >
        <div className="mb-4">
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight font-display mb-1">
            {isSignUp ? "Create Account" : "Welcome Back"}
          </h2>
          <p className="text-xs text-gray-500 font-medium">
            {isSignUp
              ? "Sign up to explore custom curated micro trips."
              : "Sign in to continue your spontaneity adventure."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sandra Johnson"
                  className="w-full h-11 pl-10 pr-4 text-xs bg-slate-50 border border-slate-150 focus:border-primary-brand focus:ring-1 focus:ring-primary-brand rounded-xl font-medium outline-none transition-all"
                />
                <ShieldCheck className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full h-11 pl-10 pr-4 text-xs bg-slate-50 border border-slate-150 focus:border-primary-brand focus:ring-1 focus:ring-primary-brand rounded-xl font-medium outline-none transition-all"
              />
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                Password
              </label>
              {!isSignUp && (
                <button
                  type="button"
                  className="text-[11px] text-xs font-semibold text-primary-container hover:underline outline-none"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 pl-10 pr-10 text-xs bg-slate-50 border border-slate-150 focus:border-primary-brand focus:ring-1 focus:ring-primary-brand rounded-xl font-mono leading-none transition-all outline-none"
              />
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 outline-none"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 bg-primary-container text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-primary-brand-dark hover:shadow-lg active:scale-[0.99] disabled:opacity-50 transition-all cursor-pointer shadow-sm mt-2"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>{isSignUp ? "Create & Login" : "Login"}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="relative text-center my-5">
          <div className="absolute inset-x-0 top-2 border-t border-slate-100" />
          <span className="relative inline-block px-3 text-[10px] font-bold tracking-widest text-slate-400 uppercase bg-white">
            OR
          </span>
        </div>

        {/* Social logins */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={() => socialLogin("Google")}
            className="flex items-center justify-center gap-2 h-11 hover:bg-slate-100 rounded-xl border border-slate-150 text-xs font-bold text-slate-700 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Chrome className="w-4 h-4 text-red-500" />
            <span>Google</span>
          </button>
          <button
            onClick={() => socialLogin("Apple")}
            className="flex items-center justify-center gap-2 h-11 hover:bg-slate-100 rounded-xl border border-slate-150 text-xs font-bold text-slate-700 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Apple className="w-4 h-4 text-slate-900" />
            <span>Apple</span>
          </button>
        </div>

        {/* Create / Signin Toggler */}
        <p className="text-center text-xs text-slate-500 font-medium font-sans">
          {isSignUp ? "Already have an account? " : "Don't have an account? "}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-primary-container font-extrabold hover:underline cursor-pointer"
          >
            {isSignUp ? "Sign In" : "Create Account"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
