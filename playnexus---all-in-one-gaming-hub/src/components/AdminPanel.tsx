import React, { useState } from 'react';
import { X, Lock, ShieldCheck, Plus, Trash2, Edit3, Image as ImageIcon } from 'lucide-react';
import { GAMES } from '../constants';

export const AdminPanel = ({ onClose }: { onClose: () => void }) => {
  const [games, setGames] = useState(GAMES);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/95 backdrop-blur-md p-4">
      <div className="w-full max-w-4xl max-h-[90vh] bg-slate-900 rounded-3xl border border-white/10 flex flex-col overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-brand-primary" />
            <h2 className="text-xl font-black font-display uppercase tracking-widest">Admin Command Center</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-6 h-6" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Manage Catalog ({games.length})</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-slate-950 font-bold rounded-lg text-xs">
              <Plus className="w-4 h-4" /> ADD NEW GAME
            </button>
          </div>

          <div className="space-y-3">
             {games.map(game => (
               <div key={game.id} className="glass p-4 rounded-2xl flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <img src={game.thumbnail} className="w-12 h-12 rounded-lg object-cover" alt="" referrerPolicy="no-referrer" />
                    <div>
                      <div className="font-bold text-sm tracking-tight">{game.title}</div>
                      <div className="text-[10px] text-brand-primary font-bold uppercase">{game.category}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white"><Edit3 className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
               </div>
             ))}
          </div>
        </div>

        <div className="p-6 bg-white/5 border-t border-white/10 text-[10px] text-slate-500 font-bold text-center uppercase tracking-widest">
          Secured with PlayNexus Admin Protocol v2.4.0
        </div>
      </div>
    </div>
  );
};
