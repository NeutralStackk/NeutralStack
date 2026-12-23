import React from "react";
import { PageHero } from "../components/shared/PageHero";
import { SectionIntro } from "../components/shared/SectionIntro";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Start your next project with us"
        accent="built for your business"
        copy="Share a few details about what you need, and we will respond within one business day."
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="reveal-on-scroll">
              <SectionIntro
                eyebrow="Contact Us"
                title="Let us know how we can help"
                copy="Whether you have a clear project brief or are still exploring options, we are here to listen."
              />

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-slate-50 dark:bg-white/10 shrink-0 h-10 w-10 flex items-center justify-center text-slate-900 dark:text-white">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white">Email</h4>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">hello@neutralstack.io</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-slate-50 dark:bg-white/10 shrink-0 h-10 w-10 flex items-center justify-center text-slate-900 dark:text-white">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white">Location</h4>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">NeutralStack Studio</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-slate-50 dark:bg-white/10 shrink-0 h-10 w-10 flex items-center justify-center text-slate-900 dark:text-white">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white">Follow Us</h4>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Twitter • Instagram • LinkedIn</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal-on-scroll delay-100">
              <div className="rounded-2xl bg-white dark:bg-slate-900 p-8 shadow-sm border border-slate-200 dark:border-white/5">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Send us a message</h3>
                <form className="flex flex-col gap-4">
                  <div className="flex flex-col gap-4 md:flex-row">
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 outline-none focus:ring-2 focus:ring-slate-500 text-slate-800 dark:text-white transition"
                      />
                    </div>
                    <div className="flex-1">
                      <input
                        type="email"
                        placeholder="Email address"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 outline-none focus:ring-2 focus:ring-slate-500 text-slate-800 dark:text-white transition"
                      />
                    </div>
                  </div>
                  <textarea
                    placeholder="Tell us about your project"
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 outline-none focus:ring-2 focus:ring-slate-500 text-slate-800 dark:text-white transition"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-3 font-semibold text-sm transition hover:bg-slate-800 dark:hover:bg-slate-100"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}