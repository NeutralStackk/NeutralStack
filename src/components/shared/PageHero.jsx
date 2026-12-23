import React from "react";

export const PageHero = ({ eyebrow, title, accent, copy, children }) => {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44 border-b border-slate-100 dark:border-slate-900/60 bg-white/20 dark:bg-transparent">
      <div className="hero-grid absolute inset-0" />
      <div className="brand-orb absolute left-1/2 top-28 h-80 w-80 -translate-x-1/2 rounded-full" />
      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{eyebrow}</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.15]">
          {title} {accent && <span className="gradient-text">{accent}</span>}
        </h1>
        {copy && <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-500 dark:text-slate-400">{copy}</p>}
        {children}
      </div>
    </section>
  );
};