import React from "react";

const HeroVisual = () => {
  return (
    <div className="browser-mockup relative overflow-hidden rounded-2xl w-full">
      <div className="browser-header">
        <span className="dot dot-red"></span>
        <span className="dot dot-yellow"></span>
        <span className="dot dot-green"></span>
        <span className="browser-address">https://neutralstack.com/dashboard</span>
      </div>
      <div className="bg-[#faf8f0] dark:bg-[#121210] p-4 flex gap-4 h-[240px] text-slate-800 dark:text-slate-100 border-t border-slate-200/50 dark:border-white/[0.04] transition-all">
        {/* Sidebar */}
        <div className="w-1/4 border-r border-slate-200/30 dark:border-white/5 pr-3 hidden sm:flex flex-col gap-2.5">
          <div className="h-6 bg-slate-900/10 dark:bg-white/10 rounded-lg w-full" />
          <div className="h-4 bg-slate-900/5 dark:bg-white/5 rounded-md w-5/6" />
          <div className="h-4 bg-slate-900/5 dark:bg-white/5 rounded-md w-4/5" />
          <div className="h-4 bg-slate-900/5 dark:bg-white/5 rounded-md w-3/4" />
        </div>
        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200/60 dark:border-white/5">
            <span className="text-xs font-bold">Workspace Overview</span>
            <div className="h-4 w-12 bg-slate-900/10 dark:bg-white/10 rounded-full" />
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            <div className="bg-white dark:bg-slate-900/50 rounded-xl p-2 border border-slate-200/50 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.55rem] font-medium text-slate-400">Total Builds</span>
              <span className="text-xs font-bold mt-0.5">24 Active</span>
            </div>
            <div className="bg-white dark:bg-slate-900/50 rounded-xl p-2 border border-slate-200/50 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.55rem] font-medium text-slate-400">Launch Velocity</span>
              <span className="text-xs font-bold mt-0.5">4.2d Avg</span>
            </div>
            <div className="bg-white dark:bg-slate-900/50 rounded-xl p-2 border border-slate-200/50 dark:border-white/5 flex flex-col justify-between shadow-sm">
              <span className="text-[0.55rem] font-medium text-slate-400">Security Index</span>
              <span className="text-xs font-bold mt-0.5 text-emerald-600 dark:text-emerald-400">A+ Secure</span>
            </div>
          </div>
          {/* Chart SVG */}
          <div className="h-16 w-full flex items-end">
            <svg className="w-full h-full" viewBox="0 0 300 80" fill="none">
              <path
                d="M0 70 Q30 30, 60 50 T120 20 T180 60 T240 30 T300 10 L300 80 L0 80 Z"
                fill="url(#chartGrad)"
                opacity="0.1"
              />
              <path
                d="M0 70 Q30 30, 60 50 T120 20 T180 60 T240 30 T300 10"
                className="stroke-slate-800 dark:stroke-slate-200"
                strokeWidth="2"
                fill="none"
              />
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="80">
                  <stop offset="0%" stopColor="#3e4145" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroVisual;