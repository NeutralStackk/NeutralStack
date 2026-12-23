import React, { Fragment } from "react";
import { Check, Globe, BarChart3, CalendarCheck, ShoppingBag, ShieldCheck, Sparkles } from "lucide-react";
import { PageHero } from "../components/shared/PageHero";
import { SectionIntro } from "../components/shared/SectionIntro";
import { vastrapathPricing } from "../data/constants";

const vastrapathMatrix = [
  {
    category: "Store Management",
    features: [
      { name: "Single Store", starter: true, growth: true, enterprise: true },
      { name: "Multiple Stores/Branches", starter: false, growth: false, enterprise: true },
      { name: "Store Settings & Configurations", starter: true, growth: true, enterprise: true },
      { name: "Custom Brand Identity", starter: true, growth: true, enterprise: true },
    ],
  },
  {
    category: "Product Management",
    features: [
      { name: "Product Catalog", starter: true, growth: true, enterprise: true },
      { name: "Categories & Collections", starter: true, growth: true, enterprise: true },
      { name: "Product Variants (Size, Color)", starter: true, growth: true, enterprise: true },
      { name: "Product Images", starter: true, growth: true, enterprise: true },
      { name: "Bulk Product Upload", starter: false, growth: true, enterprise: true },
      { name: "SKU Management", starter: false, growth: true, enterprise: true },
      { name: "AI Product Description Generation", starter: false, growth: false, enterprise: true },
    ],
  },
];

const coreCapabilities = [
  { title: "Product Cataloging", desc: "Define standard categories, apparel collections, and custom sizing/color variants.", icon: Globe },
  { title: "Smart Stock Control", desc: "Log stock history adjustments, low inventory alerts, and transfers between multiple stores.", icon: BarChart3 },
  { title: "Order Dispatch Center", desc: "Receive storefront web orders, update status triggers, and handle returns/exchanges.", icon: CalendarCheck },
  { title: "Customer Database", desc: "Store purchase history trends, segment loyalty campaigns, and record notes.", icon: ShoppingBag },
  { title: "Role-Based Permissions", desc: "Manage employee shifts, roles, and action history logs in one secure portal.", icon: ShieldCheck },
  { title: "AI Retail Assistant", desc: "Auto-generate product descriptions and forecast sales trends based on past demand.", icon: Sparkles },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="VastraPath Clothing SaaS"
        title="The Unified Business Control Center for"
        accent="Clothing Stores."
        copy="A cloud-based SaaS platform that helps apparel retail owners manage product catalogs, variants, stocks, orders, campaigns, and staff across single or multiple stores from a single secured dashboard."
      />

      {/* Features Overview */}
      <section className="section-spacing">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Core Product Capabilities"
            title="Everything you need to operate digitally"
            copy="VastraPath simplifies standard retail tasks by consolidating frontend sales and back-end warehouse administration."
            centered
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreCapabilities.map(({ title, desc, icon: Icon }, index) => (
              <article key={title} className={`glass-card reveal-on-scroll rounded-2xl p-7 delay-${index * 75}`}>
                <Icon className="mb-5 h-6 w-6 text-slate-800 dark:text-slate-200" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="text-sm leading-6 text-slate-500 dark:text-slate-400 mt-2.5">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Matrix Cards */}
      <section className="section-spacing pt-4 border-t border-slate-200/50 dark:border-white/[0.05] bg-white/[0.15] dark:bg-transparent">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Pricing Options"
            title="Flexible pricing scaled for your business size"
            copy="Choose the plan that fits your current operational scale. Upgrade or downgrade as your branches grow."
            centered
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {vastrapathPricing.map(({ plan, price, userCharge, pos, features }, index) => (
              <article
                key={plan}
                className={`glass-card reveal-on-scroll rounded-3xl p-8 flex flex-col justify-between border ${plan === "Growth" ? "border-slate-800 dark:border-white ring-1 ring-slate-800/10 dark:ring-white/10 shadow-md relative" : "border-slate-200 dark:border-slate-800"} delay-${index * 100}`}
              >
                {plan === "Growth" && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[0.65rem] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{plan}</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">{pos}</p>

                  <div className="mt-6 border-b border-slate-200/60 dark:border-white/5 pb-6">
                    <span className="text-4xl font-extrabold text-slate-900 dark:text-white">{price}</span>
                    <span className="text-sm font-medium text-slate-400">/month</span>
                    <p className="text-xs text-slate-500 mt-2 font-medium bg-slate-100 dark:bg-white/5 px-2.5 py-1 rounded inline-block">
                      +{userCharge} per additional staff user
                    </p>
                  </div>

                  <ul className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-400">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <Check className="h-4 w-4 text-slate-800 dark:text-slate-200 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Matrix Table */}
      <section className="section-spacing pt-4 border-t border-slate-200/50 dark:border-white/[0.05]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Detailed Feature Matrix"
            title="Compare plans in depth"
            copy="Evaluate the complete VastraPath feature matrix to pick the right administrative features for your staff."
            centered
          />

          <div className="mt-14 comparison-table-wrapper reveal-on-scroll">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature Category & Items</th>
                  <th>Starter</th>
                  <th>Growth</th>
                  <th>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {vastrapathMatrix.map((cat) => (
                  <Fragment key={cat.category}>
                    <tr className="category-row">
                      <td colSpan="4">{cat.category}</td>
                    </tr>
                    {cat.features.map((feat) => (
                      <tr key={feat.name}>
                        <td>{feat.name}</td>
                        <td className="font-semibold text-center">{feat.starter ? "✅" : "❌"}</td>
                        <td className="font-semibold text-center">{feat.growth ? "✅" : "❌"}</td>
                        <td className="font-semibold text-center">{feat.enterprise ? "✅" : "❌"}</td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}