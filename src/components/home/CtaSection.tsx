"use client";

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function CtaSection() {
    return (
        <section id="cta" aria-label="Get Started Call to Action" className="py-12 bg-slate-50 dark:bg-slate-950">
            <div className="container-xl">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 md:p-10 text-slate-900 dark:text-white">
                    <div className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-5">
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                            Accelerate Your Global <span className="text-blue-700 dark:text-blue-400">Career Search</span>
                        </h2>

                        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
                            Connect directly with enterprises hiring remote and international talent across engineering, product, and finance.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center items-center pt-1">
                            <Link href="/signup" className="btn-primary w-full sm:w-auto px-6 py-2.5 text-sm">
                                Get Started Free <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link href="/jobs" className="btn-secondary w-full sm:w-auto px-6 py-2.5 text-sm">
                                Browse Global Jobs
                            </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200 dark:border-slate-800 w-full text-center">
                            {[
                                { value: "120+", label: "Countries" },
                                { value: "85k+", label: "Open Roles" },
                                { value: "24 hrs", label: "Avg Response" },
                            ].map((s, i) => (
                                <div key={i}>
                                    <span className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white block">{s.value}</span>
                                    <span className="text-[11px] text-slate-500 uppercase tracking-wider font-medium">{s.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
