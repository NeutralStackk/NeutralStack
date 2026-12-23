import React from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";

export const PopupToast = ({ isOpen, onClose }) => {
  // Respect isOpen - only render when open
  if (!isOpen) return null;

  // Check if already dismissed
  const dismissed = sessionStorage.getItem("popupDismissed");
  if (dismissed === "true") return null;

  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-sm rounded-2xl border border-slate-200 dark:border-white/10 bg-[#faf8f0] dark:bg-[#141412] p-5 shadow-2xl transition-all duration-300 translate-y-0 opacity-100">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5 mb-1">
            <Sparkles className="h-3.5 w-3.5 text-slate-800 dark:text-white" />
            Early Access Launch
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              onClose();
              sessionStorage.setItem("popupDismissed", "true");
            }}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 transition"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
