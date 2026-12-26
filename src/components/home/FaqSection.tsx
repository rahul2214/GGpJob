"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FaqSection() {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <section id="faq" aria-label="Platform Rules and FAQs" className="py-12 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
            <div className="container-xl">
                <div className="text-center mb-8">
                    <h2 className="section-heading mb-2">
                        Frequently Asked <span className="text-blue-700 dark:text-blue-400">Questions</span>
                    </h2>
                    <p className="section-subheading mx-auto">
                        Key information regarding verification, credit policies, and hiring workflows.
                    </p>
                </div>

                <div className="space-y-2.5 max-w-3xl mx-auto">
                    {[
                        {
                            q: "How do job postings work for recruiters?",
                            a: "Recruiters can publish active openings directly on the platform. Plans include dedicated applicant quotas, candidate ranking reports, and direct messaging."
                        },
                        {
                            q: "How does direct messaging work between candidates and recruiters?",
                            a: "Once an application is submitted or reviewed, a dedicated thread is opened so recruiters and candidates can share resume updates and schedule interviews."
                        },
                        {
                            q: "How are jobseeker credits used?",
                            a: "Credits unlock priority resume evaluations and AI tailoring diagnostics."
                        },
                        {
                            q: "How are recruiter accounts and listings verified?",
                            a: "All recruiter registrations undergo corporate domain checks to ensure active and authentic openings."
                        },
                        {
                            q: "Can recruiters track application stages and candidate pipelines?",
                            a: "Yes. The recruiter dashboard provides stage management, skill filtering, and structured candidate screening answers."
                        }
                    ].map((faq, idx) => (
                        <div key={idx} className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
                            <button
                                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                className={`w-full text-left flex items-center justify-between gap-4 px-4 py-3 font-semibold text-sm transition-colors ${
                                    openFaq === idx
                                        ? 'bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white'
                                        : 'bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900'
                                }`}
                            >
                                <span>{faq.q}</span>
                                <ChevronDown className={`w-4 h-4 shrink-0 text-slate-500 transition-transform ${openFaq === idx ? 'rotate-180 text-blue-700 dark:text-blue-400' : ''}`} />
                            </button>
                            {openFaq === idx && (
                                <div className="px-4 pb-3 pt-1 text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                                    {faq.a}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
