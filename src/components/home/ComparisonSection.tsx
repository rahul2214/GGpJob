"use client";

import { Check, X, Shield, Users, Zap, Globe } from "lucide-react";

const TRADITIONAL = [
  { icon: X, label: "Cold email into the void", sub: "No response, no context" },
  { icon: X, label: "ATS spam filter", sub: "Resume never seen by humans" },
  { icon: X, label: "Consistent ghosting", sub: "Zero feedback, zero closure" },
  { icon: X, label: "Lengthy hiring cycles", sub: "Uncertain timeline and waiting" },
  { icon: X, label: "Low callback rates", sub: "Applications lost in volume" },
];

const JOBSDART = [
  { icon: Users, label: "Direct recruiter chat", sub: "Direct connection to hiring team" },
  { icon: Shield, label: "ATS Optimization", sub: "Score & review resume compatibility" },
  { icon: Zap, label: "Verified hire milestones", sub: "Clear process and status visibility" },
  { icon: Globe, label: "Direct applicant review", sub: "Submissions go straight to hiring teams" },
  { icon: Check, label: "Tailored resumes", sub: "Structured for role requirements" },
];

export function ComparisonSection() {
  return (
    <section className="py-12 px-4 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="container-xl">
        <div className="mb-8 text-center">
          <h2 className="section-heading">
            Why candidates &amp; recruiters choose{" "}
            <span className="text-blue-700 dark:text-blue-400">JobsDart</span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Connect directly with hiring teams and track every stage of your application.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 max-w-5xl mx-auto">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5">
            <div className="mb-4 flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-200 dark:bg-slate-800 text-slate-500">
                <X className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Legacy Process
                </p>
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                  Traditional Job Boards
                </h3>
              </div>
              <span className="ml-auto rounded bg-rose-50 dark:bg-rose-950/40 px-2 py-0.5 text-[11px] font-medium text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
                Unstructured
              </span>
            </div>

            <ul className="space-y-3">
              {TRADITIONAL.map(({ icon: Icon, label, sub }) => (
                <li key={label} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-rose-50 dark:bg-rose-950/40 text-rose-600">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 line-through decoration-rose-400">
                      {label}
                    </p>
                    <p className="text-xs text-slate-500">{sub}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="rounded-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5 text-center">
                <p className="text-base font-bold text-slate-700 dark:text-slate-300">Manual</p>
                <p className="text-[11px] text-slate-500">application filtering</p>
              </div>
              <div className="rounded-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5 text-center">
                <p className="text-base font-bold text-rose-600">Low</p>
                <p className="text-[11px] text-slate-500">visibility &amp; feedback</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-900 p-5">
            <div className="mb-4 flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                <Zap className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Direct Platform
                </p>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">JobsDart</h3>
              </div>
              <span className="ml-auto rounded bg-blue-50 dark:bg-blue-950 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                Verified
              </span>
            </div>

            <ul className="space-y-3">
              {JOBSDART.map(({ icon: Icon, label, sub }) => (
                <li key={label} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{sub}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5 text-center">
                <p className="text-base font-bold text-blue-700 dark:text-blue-400">Direct</p>
                <p className="text-[11px] text-slate-500">hiring access</p>
              </div>
              <div className="rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5 text-center">
                <p className="text-base font-bold text-slate-900 dark:text-white">Instant</p>
                <p className="text-[11px] text-slate-500">ATS resume scoring</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
