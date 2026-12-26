"use client";

import { useState } from 'react';
import { UserCheck, Shield, ArrowRight, Target } from 'lucide-react';
import Link from 'next/link';

const tabs = [
  { id: "seeker", label: "For Job Seekers", icon: UserCheck },
  { id: "recruiter", label: "For Recruiters", icon: Shield }
];

const contentMap = {
  seeker: {
    badge: "Job Seeker Workflow",
    title: "Apply directly to verified corporate opportunities",
    desc: "Search active openings, check ATS compatibility, and communicate directly with hiring managers.",
    features: [
      "ATS Resume scoring and keyword gap analysis",
      "Direct application tracking with stage updates",
      "Structured interview preparation and skill matching"
    ],
    cta: "Start Applying",
    href: "/signup",
  },
  recruiter: {
    badge: "Recruiter Workflow",
    title: "Post roles and manage candidate pipelines",
    desc: "Publish job openings, review ranked applicant submissions, and coordinate interviews directly.",
    features: [
      "Candidate ATS match scoring and screening questions",
      "Filter applicants by location, skills, and experience",
      "Direct candidate messaging within each requisition"
    ],
    cta: "Hire Candidates",
    href: "/signup?role=recruiter",
  }
};

export function RoleTabs() {
  const [activeTab, setActiveTab] = useState<"seeker" | "recruiter">("seeker");
  const content = contentMap[activeTab];

  return (
    <section className="py-12 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="container-xl">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h2 className="section-heading mb-2">
            Built for Candidates &amp; Hiring Teams
          </h2>
          <p className="section-subheading mx-auto">
            Dedicated workflows for job discovery, resume evaluation, and structured hiring.
          </p>
        </div>

        <div className="flex justify-center mb-6">
          <div className="flex bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-md gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded text-xs sm:text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-blue-700 text-white"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-6 md:p-8 border border-slate-200 dark:border-slate-800">
          <div className="grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 flex flex-col space-y-4">
              <span className="inline-flex items-center w-fit text-[11px] font-semibold px-2.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                {content.badge}
              </span>

              <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                {content.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {content.desc}
              </p>

              <div className="space-y-2 pt-1">
                {content.features.map((feat, i) => (
                  <div key={i} className="flex gap-2.5 items-center">
                    <span className="w-4 h-4 rounded flex items-center justify-center shrink-0 text-[10px] bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800 font-bold">
                      ✓
                    </span>
                    <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href={content.href}
                  className="btn-primary px-5 py-2.5 text-sm"
                >
                  {content.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-5 hidden md:block">
              <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-6 rounded-lg flex flex-col justify-center items-center text-center">
                <div className="w-12 h-12 rounded-md flex items-center justify-center mb-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400">
                  {activeTab === 'seeker' ? <Target className="w-6 h-6" /> : <Shield className="w-6 h-6" />}
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1.5">Verified Platform</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed max-w-[240px]">
                  Every {activeTab === 'seeker' ? 'candidate profile' : 'employer account'} is verified to maintain listing integrity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
