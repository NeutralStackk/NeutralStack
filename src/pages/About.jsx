import React from "react";
import { PageHero } from "../components/shared/PageHero";
import { SectionIntro } from "../components/shared/SectionIntro";

const values = [
  "Traditional Approach",
  "Modern Approach",
  "Traditional",
  "Modern",
  "Traditional",
  "Modern",
];

const aboutValues = [
  "Traditional Approach",
  "Modern Approach",
  "Traditional",
  "Modern",
  "Traditional",
  "Modern",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="Crafting digital experiences with purpose and precision"
        accent="for businesses that demand more"
        copy="We are a boutique product studio focused on building meaningful, sustainable digital products for businesses that value quality, clarity, and long-term value."
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Our Values"
            title="The principles that define our work"
            copy="These are not marketing slogans — they are the standards we hold ourselves to on every engagement."
            centered
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <article
                key={value}
                className={`service-card rounded-2xl p-6 reveal-on-scroll delay-${(index % 6) * 75}`}
              >
                <div className="mb-5 h-6 w-6 text-slate-800 dark:text-slate-200">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-.552 0-1 .435-1 1s.435 1 1 1 1-.435 1-1-.435-1-1-1zm0 6c-.552 0-1 .435-1 1s.435 1 1 1 1-.435 1-1-.435-1-1-1zm6-8c.552 0 1-.435 1-1s-.435-1-1-1-.435-1-1 1 1 .435 1 1-.435 1-1zM4 4h16v16H4V4zm16 4v16H4H2v16h16v16h16v2" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{value}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">{aboutValues[index]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-white/[0.15] dark:bg-transparent border-t border-b border-slate-200/50 dark:border-white/[0.04]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Our Difference"
            title="Beyond the agency model"
            copy="We are not a typical agency. We are a product studio that builds long-term partnerships to create sustainable digital products."
            centered
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            <article className="rounded-2xl bg-slate-50 dark:bg-white/5 p-8 reveal-on-scroll">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Quality Over Quantity</h3>
              <p className="mt-6 space-y-4 text-slate-600 dark:text-slate-400">
                We focus on fewer, higher-impact projects rather than chasing endless work. This allows us to maintain exceptional quality and deep product knowledge.
              </p>
            </article>
            <article className="rounded-2xl bg-slate-50 dark:bg-white/5 p-8 reveal-on-scroll delay-100">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Craftsmanship & Care</h3>
              <p className="mt-6 space-y-4 text-slate-600 dark:text-slate-400">
                Every detail is intentional. From UI micro-interactions to backend architecture, we take pride in building products that feel complete and polished.
              </p>
            </article>
            <article className="rounded-2xl bg-slate-50 dark:bg-white/5 p-8 reveal-on-scroll delay-100">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Sustainable Partnerships</h3>
              <p className="mt-6 space-y-4 text-slate-600 dark:text-slate-400">
                We measure our success by your long-term success. Our incentives are aligned with your growth, not project completion dates.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}