import React from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Products", href: "/products" },
  { label: "Goal", href: "/goal" },
  { label: "About Us", href: "/about" },
  { label: "Help & Support", href: "/support" },
];

export const Footer = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-white/[0.07] bg-white dark:bg-[#121210] transition-colors duration-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.25fr_1fr_0.9fr]">
        <div>
          <span className="text-xl font-bold text-slate-900 dark:text-white">NeutralStack</span>
          <p className="mt-5 max-w-sm leading-7 text-slate-500 dark:text-slate-400">
            Premium websites and mobile apps for modern businesses, built and managed by a long-term digital partner.
          </p>
        </div>
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">Pages</p>
          <div className="grid grid-cols-2 gap-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">Contact</p>
          <p className="mb-5 text-sm leading-7 text-slate-500 dark:text-slate-400">
            Have an idea? Launch it with a modern managed partner.
          </p>
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-white/[0.06] px-5 py-6 text-center text-sm text-slate-400 dark:text-slate-500">
        &copy; {new Date().getFullYear()} NeutralStack. All rights reserved.
      </div>
    </footer>
  );
};