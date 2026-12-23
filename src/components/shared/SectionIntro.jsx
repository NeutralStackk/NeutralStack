import React from "react";

export const SectionIntro = ({ eyebrow, title, copy, centered = false }) => {
  return (
    <>
      <div className={`mb-6 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 ${centered ? "text-center" : ""}`}>
        {eyebrow}
      </div>
      <h2 className={`text-2xl font-bold text-slate-900 dark:text-white ${centered ? "text-center" : ""} sm:text-3xl leading-[1.15]`}>
        {title}
      </h2>
      {copy && (
        <p className={`mt-2.5 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400 ${centered ? "mx-auto" : ""}`}>
          {copy}
        </p>
      )}
    </>
  );
};
