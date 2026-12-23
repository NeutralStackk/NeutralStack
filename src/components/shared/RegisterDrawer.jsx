import React from "react";

export const RegisterDrawer = ({ isOpen, onClose }) => {
  return (
    <>
      <div
        className={`contact-overlay ${isOpen ? "open" : ""}`}
        onClick={() => onClose()}
      />
      <div className={`contact-drawer ${isOpen ? "open" : ""}`}>
        <div className="p-6 sm:p-8 flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Pre-Register for VastraPath</h2>
              <button
                onClick={() => onClose()}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 transition"
                aria-label="Close drawer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
              Register your business details today to secure a 15% discount on our Growth and Enterprise plans when VastraPath launches.
            </p>
            <form className="flex flex-col gap-4">
              <div className="flex flex-col">
                <input
                  type="text"
                  placeholder="Business name"
                  className="px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 outline-none text-sm text-slate-800 dark:text-white focus:border-slate-800 dark:focus:border-white transition w-full"
                />
              </div>
              <div className="flex flex-col">
                <input
                  type="email"
                  placeholder="Email address"
                  className="px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 outline-none text-sm text-slate-800 dark:text-white focus:border-slate-800 dark:focus:border-white transition w-full"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 text-xs font-semibold transition shrink-0 hover:bg-slate-800 dark:hover:bg-slate-100"
                onClick={() => onClose()}
              >
                Register
              </button>
            </form>
          </div>
          
          <div className="mt-8 border-t border-slate-200/50 dark:border-white/5 pt-6 text-xs text-slate-400 dark:text-slate-500">
            <p>Secured early access queue.</p>
          </div>
        </div>
      </div>
    </>
  );
};
