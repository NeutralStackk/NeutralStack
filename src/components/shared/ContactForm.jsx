import React from "react";

export const ContactForm = ({ onClose }) => {
  return (
    <div className="mt-8">
      <form className="flex flex-col gap-4">
        <div className="flex flex-col">
          <input
            type="text"
            placeholder="Your name"
            className="px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 outline-none text-sm text-slate-800 dark:text-white focus:border-slate-800 dark:focus:border-white transition w-full"
          />
        </div>
        <div className="flex flex-col">
          <input
            type="email"
            placeholder="Your email"
            className="px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 outline-none text-sm text-slate-800 dark:text-white focus:border-slate-800 dark:focus:border-white transition w-full"
          />
        </div>
        <div className="flex flex-col">
          <textarea
            placeholder="Your message"
            rows="5"
            className="px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 outline-none text-sm text-slate-800 dark:text-white focus:border-slate-800 dark:focus:border-white transition w-full"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 text-xs font-semibold transition shrink-0 hover:bg-slate-800 dark:hover:bg-slate-100"
          onClick={() => onClose()}
        >
          Submit
        </button>
      </form>
    </div>
  );
};