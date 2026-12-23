import React, { useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/products", label: "Products" },
  { path: "/goal", label: "Goal" },
  { path: "/about", label: "About" },
  { path: "/support", label: "Support" },
];

export const Navbar = ({
  currentPath,
  theme,
  setTheme,
  onContactClick,
  onRegisterClick
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigate = (path) => {
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
    setIsMobileOpen(false);
  };

  const linkClass = (path) =>
    `text-sm font-medium transition ${
      currentPath === path
        ? "text-slate-900 dark:text-white"
        : "text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/70 dark:border-white/5 bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-16">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2.5 text-xl font-bold text-slate-900 dark:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-sm font-black text-white dark:bg-white dark:text-slate-900">
            N
          </span>
          NeutralStack
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={linkClass(link.path)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>
          <button
            onClick={onContactClick}
            className="hidden rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5 sm:block"
          >
            Contact
          </button>
          <button
            onClick={onRegisterClick}
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            Register
          </button>
          <button
            onClick={() => setIsMobileOpen((v) => !v)}
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 md:hidden"
            aria-label="Toggle mobile menu"
          >
            {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <nav className="border-t border-slate-200 dark:border-white/5 bg-white px-5 py-4 md:hidden dark:bg-slate-950">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                  currentPath === link.path
                    ? "bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white"
                    : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setIsMobileOpen(false);
                onContactClick();
              }}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5"
            >
              Contact
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
