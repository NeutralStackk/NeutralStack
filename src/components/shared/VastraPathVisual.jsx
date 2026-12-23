import React from "react";
import { ShoppingBag, Menu } from "lucide-react";

export const VastraPathVisual = () => {
  return (
    <div className="device-mockups-overlap relative w-full">
      <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-r from-slate-500/5 to-slate-500/5 blur-3xl opacity-50 dark:opacity-10" />

      {/* Laptop Frame (Back Layer) */}
      <div className="laptop-frame browser-mockup rounded-xl overflow-hidden shadow-lg border border-slate-200/60 dark:border-white/5">
        <div className="browser-header">
          <span className="dot dot-red"></span>
          <span className="dot dot-yellow"></span>
          <span className="dot dot-green"></span>
          <span className="browser-address">https://vastrapath.com/admin</span>
        </div>
        <div className="aspect-[1.72/1] bg-[#faf8f0] dark:bg-[#1c1c1a] p-4 flex flex-col justify-between h-full border-t border-slate-200/50 dark:border-white/[0.04] transition-all">
          <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-white/5 pb-2">
            <span className="text-[0.65rem] font-bold tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
              <ShoppingBag className="h-3.5 w-3.5 text-slate-800 dark:text-white" /> VastraPath Admin
            </span>
            <span className="h-3.5 w-3.5 rounded-full bg-slate-200 dark:bg-white/10" />
          </div>

          <div className="grid grid-cols-3 gap-2 my-2 flex-1">
            <div className="bg-white dark:bg-slate-900 rounded p-2 border border-slate-200/40 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.45rem] font-medium text-slate-400">Total Sales</span>
              <span className="text-xs font-bold text-slate-800 dark:text-white">₹45,280</span>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded p-2 border border-slate-200/40 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.45rem] font-medium text-slate-400">Active Orders</span>
              <span className="text-xs font-bold text-slate-800 dark:text-white">18 Pending</span>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded p-2 border border-slate-200/40 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.45rem] font-medium text-slate-400">Low Stock Alert</span>
              <span className="text-[0.55rem] font-bold text-red-500">4 Items</span>
            </div>
          </div>

          <div className="h-4 bg-slate-200/50 dark:bg-white/5 rounded w-full mt-auto" />
        </div>
      </div>

      {/* Phone Frame (Front Layer) */}
      <div className="phone-frame browser-mockup rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-300 dark:border-slate-800">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 flex justify-center items-center">
          <span className="w-10 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
        <div className="aspect-[9/16] bg-white dark:bg-[#121210] p-3 flex flex-col justify-between h-full border-t border-slate-200/50 dark:border-white/[0.04] transition-all">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-white/5">
            <span className="text-[0.5rem] font-bold text-slate-800 dark:text-white">Boutique Store</span>
            <Menu className="h-3 w-3 text-slate-500" />
          </div>
          <div className="flex-1 my-3 bg-slate-50 dark:bg-white/[0.01] rounded-xl p-2 flex flex-col items-center justify-center border border-dashed border-slate-200/60 dark:border-white/5">
            <ShoppingBag className="h-7 w-7 text-slate-400/20 mb-2" />
            <span className="text-[0.42rem] text-slate-400 text-center font-medium">Boutique Storefront Live</span>
          </div>
          <div className="h-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg flex items-center justify-center text-[0.5rem] font-bold uppercase tracking-wider transition">
            Shop Now
          </div>
        </div>
      </div>
    </div>
  );
};