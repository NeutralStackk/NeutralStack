import React from "react";

export const LogoStatement = () => {
  return (
    <div className="glass-card mx-auto mt-14 flex max-w-4xl flex-col items-center gap-6 rounded-3xl p-6 sm:flex-row sm:text-left shadow-sm">
      <BrandMark compact />
      <div>
        <p className="font-semibold text-slate-900 dark:text-white">Neutral foundation. Powerful stack.</p>
        <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
          Our layered mark represents the connected design, technology, and support that help businesses scale
          confidently online.
        </p>
      </div>
    </div>
  );
};