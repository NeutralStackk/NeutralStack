import React from "react";

export const BrandMark = ({ compact = false }) => {
  return (
    <div className="flex items-center gap-3">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-6 w-6" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2v4a8 8 0 0 0 8 8 8 8 0 0 0-8-8zm0 12a6 6 0 1 1 0-12 6 6 0 0 1 0 12z" />
      </svg>
      <span className="text-lg font-semibold text-slate-900 dark:text-white">NeutralStack</span>
    </div>
  );
};