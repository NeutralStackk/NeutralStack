import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export const NewsletterSection = () => {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="border-t border-slate-200 dark:border-white/[0.05] bg-white/[0.03] py-14">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <span className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Newsletter</span>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Get Digital Stack Insights</h3>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">
          Subscribe to get updates on new features, business guides, and pre-release options. No spam, unsubscribe anytime.
        </p>
        
        {subscribed ? (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            Thank you for subscribing to our newsletter!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 outline-none text-sm text-slate-800 dark:text-white focus:border-slate-800 dark:focus:border-white transition w-full"
            />
            <button
              type="submit"
              className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 text-xs font-semibold transition shrink-0 hover:bg-slate-800 dark:hover:bg-slate-100"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
