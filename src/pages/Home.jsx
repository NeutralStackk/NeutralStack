import React from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { Hero } from "../components/shared/Hero";
import { VastraPathVisual } from "../components/shared/VastraPathVisual";
import { services, businessTypes, adminCapabilities, processSteps } from "../data/constants";
import { SectionIntro } from "../components/shared/SectionIntro";

// Map icon name strings (stored in constants.js) to lucide-react components
const iconMap = {
  globe: Sparkles,
  "smartphone": CheckCircle2,
  "calendar-check": Sparkles,
  "monitor-smartphone": CheckCircle2,
  building2: Sparkles,
  "bar-chart-3": CheckCircle2,
  "cloud-cog": Sparkles,
  "shopping-bag": Sparkles,
};

export default function HomePage({ onExploreProductsClick }) {
  return (
    <>
      <Hero onExploreProductsClick={onExploreProductsClick} />

      {/* VastraPath Showcase Section - Mockup & Copy */}
      <section className="section-spacing bg-white/[0.15] dark:bg-transparent border-t border-b border-slate-200/50 dark:border-white/[0.04]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">

            {/* Mockup devices visual side */}
            <VastraPathVisual />

            {/* Copy details side - VastraPath text/layout */}
            <div className="reveal-on-scroll delay-100">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-3 block">
                Flagship SaaS Product
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl leading-[1.15]">
                WE ARE INTRODUCING VASTRAPATH
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-8 text-slate-600 dark:text-slate-400">
                A product which helps you go online for your clothing store, while we manage the development, hosting, and backend security.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="rounded-xl bg-slate-100 dark:bg-white/5 p-3 text-slate-800 dark:text-slate-200 shrink-0">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                    </svg>
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">Store Management System</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Consolidates products, catalog variants, stock log histories, discount campaigns, and multi-store settings in a single unified system.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="rounded-xl bg-slate-100 dark:bg-white/5 p-3 text-slate-800 dark:text-slate-200 shrink-0">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </span>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">Complete Backend &amp; Security</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Fully managed architecture including custom domain SSL certificates, standard automated server backups, and audit security layers.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={onExploreProductsClick}
                  className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 dark:bg-white px-8 py-3.5 font-semibold text-white shadow-md transition duration-300 sm:w-auto"
                >
                  View VastraPath Pricing
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* What we do / Services overview */}
      <section className="section-spacing">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="What We Do"
            title="Build, launch, and grow without technical friction"
            copy="NeutralStack brings the essentials of an excellent online business together: premium design, modern development, mobile-ready delivery, and dependable ongoing support."
            centered
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ title, copy, icon }, index) => {
              const Icon = iconMap[icon] || Sparkles;
              return (
                <article
                  key={title}
                  className={`service-card rounded-2xl p-6 reveal-on-scroll delay-${(index % 4) * 75}`}
                >
                  <Icon className="mb-5 h-6 w-6 text-slate-800 dark:text-slate-200" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">{copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works / Process overview */}
      <section className="section-spacing pt-4 border-t border-slate-200/50 dark:border-white/[0.05]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="How It Works"
            title="A clear process from idea to lasting growth"
            copy="Our process is built to keep decisions clear, timelines focused, and your digital experience supported after it becomes part of your business."
            centered
          />
          <div className="mt-14 space-y-6">
            {processSteps.map(({ title, copy, outcome }, index) => (
              <article
                key={title}
                className={`process-row reveal-on-scroll grid gap-5 rounded-3xl p-6 sm:grid-cols-[72px_1fr_auto] sm:items-center sm:p-8 delay-${index * 100}`}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#18181b] dark:bg-white text-lg font-semibold text-white dark:text-[#18181b] shadow-sm">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-500 dark:text-slate-400">{copy}</p>
                </div>
                <span className="rounded-full border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  {outcome}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
