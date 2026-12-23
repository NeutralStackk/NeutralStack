import React from "react";
import { PageHero } from "../components/shared/PageHero";
import { SectionIntro } from "../components/shared/SectionIntro";

const goals = [
  {
    title: "Premium Quality Without Premium Complexity",
    copy: "Deliver production-ready websites and apps that feel handcrafted, without the endless meetings, vague scopes, or surprise invoices.",
    icon: "Target",
  },
  {
    title: "One Partner for the Full Lifecycle",
    copy: "From the first conversation to ongoing improvements years later, we stay with you: design, development, deployment, hosting guidance, and feature iterations.",
    icon: "RefreshCw",
  },
  {
    title: "Built for Business Outcomes",
    copy: "Every pixel and line of code serves a purpose: more orders, smoother operations, better customer retention, and clearer insights.",
    icon: "TrendingUp",
  },
  {
    title: "Transparent, Fixed-Scope Delivery",
    copy: "Clear timelines, agreed scope, and no hidden costs. We define what \"done\" looks like before we start, and we deliver on it.",
    icon: "ShieldCheck",
  },
  {
    title: "Designed for Non-Technical Founders",
    copy: "You should not need a CTO to launch a great digital product. We handle the technical complexity; you steer the vision.",
    icon: "Users",
  },
  {
    title: "Long-Term Relationship Over One-Off Projects",
    copy: "Our model rewards us when your business grows. We are incentivised to keep improving your digital presence, not just ship and leave.",
    icon: "Heart",
  },
];

export default function GoalPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Aim"
        title="Build digital products that grow your business"
        accent="without the usual friction"
        copy="We exist to make premium web and mobile experiences accessible to ambitious businesses — delivered with clarity, craft, and long-term partnership."
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="What Drives Us"
            title="Six principles that guide every project"
            copy="These are not marketing slogans — they are the standards we hold ourselves to on every engagement."
            centered
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {goals.map(({ title, copy, icon }, index) => (
              <article
                key={title}
                className={`service-card rounded-2xl p-6 reveal-on-scroll delay-${(index % 6) * 75}`}
              >
                <div className="mb-5 h-6 w-6 text-slate-800 dark:text-slate-200">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-white/[0.15] dark:bg-transparent border-t border-b border-slate-200/50 dark:border-white/[0.04]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Our Mission"
            title="Make excellent digital products the norm, not the exception"
            copy="Most businesses settle for fragile, generic, or overpriced digital experiences. We are changing that by making premium craftsmanship, transparent process, and ongoing partnership the standard."
            centered
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            <article className="rounded-2xl bg-slate-50 dark:bg-white/5 p-8 reveal-on-scroll">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">For Our Clients</h3>
              <ul className="mt-6 space-y-4 text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 shrink-0 h-6 w-6 flex items-center justify-center text-xs">1</span>
                  <span>Clarity on cost, timeline, and scope from day one</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 shrink-0 h-6 w-6 flex items-center justify-center text-xs">2</span>
                  <span>A dedicated team that understands your business, not just your tickets</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 shrink-0 h-6 w-6 flex items-center justify-center text-xs">3</span>
                  <span>Post-launch support that is proactive, not reactive</span>
                </li>
              </ul>
            </article>
            <article className="rounded-2xl bg-slate-50 dark:bg-white/5 p-8 reveal-on-scroll delay-100">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">For Our Team</h3>
              <ul className="mt-6 space-y-4 text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 shrink-0 h-6 w-6 flex items-center justify-center text-xs">1</span>
                  <span>Work on meaningful projects with autonomy and craft pride</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 shrink-0 h-6 w-6 flex items-center justify-center text-xs">2</span>
                  <span>Sustainable pace, no death marches or hero culture</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 shrink-0 h-6 w-6 flex items-center justify-center text-xs">3</span>
                  <span>Continuous learning budget and mentorship culture</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}