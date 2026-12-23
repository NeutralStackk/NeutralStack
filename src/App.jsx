import React, { useEffect, useState } from "react";
import HomePage from "./pages/Home";
import ProductsPage from "./pages/Products";
import GoalPage from "./pages/Goal";
import AboutPage from "./pages/About";
import SupportPage from "./pages/Support";
import ContactPage from "./pages/Contact";
import { Navbar } from "./components/shared/Navbar";
import { Footer } from "./components/shared/Footer";
import { NewsletterSection } from "./components/shared/NewsletterSection";
import { ContactDrawer } from "./components/shared/ContactDrawer";
import { RegisterDrawer } from "./components/shared/RegisterDrawer";
import { PopupToast } from "./components/shared/PopupToast";
import "./index.css";

const routes = {
  "/": HomePage,
  "/products": ProductsPage,
  "/goal": GoalPage,
  "/about": AboutPage,
  "/support": SupportPage,
  "/contact": ContactPage,
};

const pageTitles = {
  "/": "NeutralStack | Premium Websites and Mobile Apps",
  "/products": "Our Products | NeutralStack",
  "/goal": "Our Aim & Mission | NeutralStack",
  "/about": "About Us | NeutralStack",
  "/support": "Help & Support | NeutralStack",
  "/contact": "Contact Us | NeutralStack",
};

function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/+$/, "") || "/");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayPath, setDisplayPath] = useState(path);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "light";
    }
    return "light";
  });

  // Apply theme class to <html> element
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // Handle SPA path transitions
  useEffect(() => {
    const handlePopState = () => {
      const newPath = window.location.pathname.replace(/\/+$/, "") || "/";
      setIsTransitioning(true);
      setTimeout(() => {
        setPath(newPath);
        setDisplayPath(newPath);
        window.scrollTo({ top: 0, behavior: "smooth" });
        setIsTransitioning(false);
      }, 220);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Update page title based on active path
  useEffect(() => {
    document.title = pageTitles[path] || pageTitles["/"];
  }, [path]);

  // 5-6 seconds Pop-up Toast trigger
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem("popupDismissed")) {
        setIsPopupOpen(true);
      }
    }, 5500);
    return () => clearTimeout(timer);
  }, []);

  // Scroll reveal Intersection Observer hook
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [displayPath]);

  const handleExploreProductsClick = (e) => {
    e.preventDefault();
    window.history.pushState({}, "", "/products");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const CurrentPage = routes[displayPath] || HomePage;

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 transition-colors duration-300">
      <Navbar
        currentPath={path}
        theme={theme}
        setTheme={setTheme}
        onContactClick={() => setIsContactOpen(true)}
        onRegisterClick={() => setIsRegisterOpen(true)}
      />

      <main className={`pt-20 transition-opacity duration-200 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
        <CurrentPage onExploreProductsClick={handleExploreProductsClick} />
      </main>

      <NewsletterSection />
      <Footer />

      <ContactDrawer
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <RegisterDrawer
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />

      <PopupToast
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  );
}

export default App;
