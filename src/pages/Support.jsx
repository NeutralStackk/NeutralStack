import React from "react";
import { PageHero } from "../components/shared/PageHero";
import { SectionIntro } from "../components/shared/SectionIntro";
import { ContactForm } from "../components/shared/ContactForm";

const faqs = [
  {
    question: "What is included in a typical project?",
    answer: "Every project includes discovery, design, development, testing, deployment, and 30 days of post-launch support. We also provide documentation and training for your team.",
  },
  {
    question: "How long does a project take?",
    answer: "Timelines vary by scope. A focused business website typically takes 4-8 weeks. A custom web or mobile application can take 8-16 weeks. We provide a detailed timeline during discovery.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer: "Yes. We offer flexible support plans including maintenance, security updates, feature iterations, and performance monitoring. Most clients continue with us long-term.",
  },
  {
    question: "Can you work with our existing team?",
    answer: "Absolutely. We collaborate with internal design, engineering, or marketing teams. We adapt our process to complement your existing workflow and tools.",
  },
  {
    question: "What technologies do you use?",
    answer: "We choose the right tool for the job. Common stacks include React/Next.js, React Native, Node.js, PostgreSQL, and AWS/Vercel. We prioritise maintainability and modern standards.",
  },
  {
    question: "How do you handle project changes?",
    answer: "We use a transparent change request process. Any scope adjustments are documented, estimated, and approved before work begins. No surprise costs or scope creep.",
  },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Help & Support"
        title="Answers to common questions"
        accent="about how we work"
        copy="Can't find what you are looking for? Reach out directly and we will get back to you within 24 hours."
      />

      <section className="section-spacing">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="space-y-4">
            {faqs.map(({ question, answer }, index) => (
              <details
                key={question}
                className={`rounded-xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900/50 p-6 reveal-on-scroll delay-${index * 50}`}
              >
                <summary className="flex items-center justify-between cursor-pointer list-none text-base font-medium text-slate-900 dark:text-white">
                  {question}
                  <svg className="h-5 w-5 text-slate-400 dark:text-slate-500 shrink-0 ml-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400">{answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-slate-50 dark:bg-white/5 p-8 text-center reveal-on-scroll delay-200">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Still have questions?</h3>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              We are happy to help. Send us a message and we will respond within one business day.
            </p>
            <ContactForm onClose={() => {}} />
          </div>
        </div>
      </section>
    </>
  );
}
