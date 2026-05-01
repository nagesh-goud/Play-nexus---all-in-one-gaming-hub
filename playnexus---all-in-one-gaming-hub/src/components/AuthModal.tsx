import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, Gamepad2, ArrowRight } from 'lucide-react';

export const AuthModal = ({ onClose }: { onClose: () => void }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900 rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl"
      >
        <div className="relative p-8 md:p-10">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-5 h-5" /></button>
          
          <div className="flex flex-col items-center text-center mb-10">
            <div className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(0,242,255,0.4)] mb-6">
              <Gamepad2 className="w-8 h-8 text-slate-950" />
            </div>
            <h2 className="text-3xl font-black font-display uppercase tracking-tight mb-2">
              {isLogin ? 'Welcome Back' : 'Join the Nexus'}
            </h2>
            <p className="text-slate-500 text-sm font-medium">Access your global gaming dashboard</p>
          </div>

          <form className="space-y-4" onSubmit={e => e.preventDefault()}>
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="email" 
                  placeholder="name@example.com"
                  className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-brand-primary/50 focus:outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-brand-primary/50 focus:outline-none transition-all"
                />
              </div>
            </div>

            <button 
              onClick={onClose}
              className="w-full py-4 bg-brand-primary text-slate-950 font-black rounded-2xl shadow-[0_0_30px_rgba(0,242,255,0.4)] flex items-center justify-center gap-3 hover:-translate-y-1 transition-all mt-8"
            >
              {isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'} <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-8 text-center bg-white/5 p-4 rounded-2xl border border-white/5">
            <span className="text-sm text-slate-500 font-medium">{isLogin ? "Don't have an account?" : "Already a member?"} </span>
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-brand-primary font-black hover:underline"
            >
              {isLogin ? 'SIGN UP' : 'SIGN IN'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
