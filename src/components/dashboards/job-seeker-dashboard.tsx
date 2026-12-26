"use client";

import { useUser } from "@/contexts/user-context";
import Link from "next/link";
import { ProfileStrength } from "../profile-strength";
import RecommendationSections from "../home/RecommendationSections";

export default function JobSeekerDashboard() {
  const { user } = useUser();
  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <div className="space-y-4 py-3 pb-8 px-4 md:px-6">
      <div className="hidden md:block rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Welcome back, {firstName}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Explore open positions and keep your resume updated.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/jobs"
              prefetch={false}
              className="btn-primary px-3.5 py-1.5 text-xs"
            >
              Browse Jobs
            </Link>
            <Link
              href="/ats-score"
              prefetch={false}
              className="btn-secondary px-3.5 py-1.5 text-xs"
            >
              ATS Checker
            </Link>
            <Link
              href="/resume-builder"
              prefetch={false}
              className="btn-secondary px-3.5 py-1.5 text-xs"
            >
              Resume Builder
            </Link>
          </div>
        </div>
      </div>

      {user && (
        <div className="w-full">
          <ProfileStrength user={user} />
        </div>
      )}

      <RecommendationSections />
    </div>
  );
}
