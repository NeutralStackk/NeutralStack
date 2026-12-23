import React from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";

const heroFeatures = ["Fast Launch", "Managed Platform", "Upgrade Anytime", "Websites + Mobile Apps"];

export const Hero = ({ onExploreProductsClick }) => {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="hero-grid absolute inset-0" />
      <div className="brand-orb absolute -left-48 top-40 h-[420px] w-[420px] rounded-full" />
      <div className="brand-orb absolute right-0 top-24 h-[420px] w-[420px] rounded-full" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="reveal-on-scroll">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Sparkles className="h-3.5 w-3.5" />
            Premium digital experiences for modern businesses
          </div>
          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.5rem] xl:text-[3.8rem]">
            Build Your Business Online - <span className="gradient-text">Faster Than Ever.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500 dark:text-slate-400">
            Premium websites and mobile apps without the traditional development hassle. From strategy to support,
            NeutralStack gives your business one accountable digital partner.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
            {heroFeatures.map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-slate-800 dark:text-slate-400" />
                {item}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={onExploreProductsClick}
              className="brand-button inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 font-semibold text-white shadow-md transition duration-300"
            >
              Explore Products
            </button>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 dark:border-white/15 px-8 py-3.5 font-semibold text-slate-800 dark:text-slate-200 transition hover:bg-slate-100 dark:hover:bg-white/5"
            >
              Contact Us
            </a>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
};

// Pure CSS / JSX Interactive SaaS Dashboard representation for Hero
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