"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import type { Job } from "@/lib/types";
import JobCard from "@/components/job-card";
import { useUser } from "@/contexts/user-context";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { Bookmark, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

function SavedJobsContent() {
  const { user, loading } = useUser();
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'Job Seeker')) {
      router.push('/');
      return;
    }
  }, [user, loading, router]);

  const loadSavedJobs = async () => {
    if (!user?.uuid) return;
    try {
      setFetching(true);
      const res = await fetch(`/api/jobs/saved?userId=${user.uuid}`);
      if (res.ok) {
        const data = await res.json();
        // Set all retrieved saved jobs as isSaved: true
        setJobs(data.map((j: Job) => ({ ...j, isSaved: true })));
      }
    } catch (err) {
      console.error("Failed to load saved jobs", err);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    loadSavedJobs();
  }, [user?.uuid]);

  const handleSaveToggle = (jobUuid: string, isSaved: boolean) => {
    if (!isSaved) {
      // If unbookmarked, filter it out from the current list immediately for fluid user feedback
      setJobs(prev => prev.filter(j => j.uuid !== jobUuid));
    }
  };

  if (loading || (!user && fetching)) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 pb-20 relative overflow-hidden">
      {/* Decorative Background Blobs */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">

        {/* Results List */}
        <div className="max-w-5xl">
          {fetching ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <Skeleton className="w-12 h-12 rounded-2xl" />
                      <div className="space-y-2 flex-1">
                        <Skeleton className="h-5 w-2/5 rounded-lg" />
                        <Skeleton className="h-4 w-1/5 rounded-lg" />
                      </div>
                    </div>
                    <Skeleton className="h-8 w-8 rounded-full" />
                  </div>
                  <Skeleton className="h-4 w-5/6 rounded-lg" />
                </div>
              ))}
            </div>
          ) : jobs.length > 0 ? (
            <AnimatePresence mode="popLayout">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {jobs.map((job, idx) => (
                  <motion.div
                    key={job.uuid || job.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    transition={{ duration: 0.35 }}
                  >
                    <JobCard
                      job={job}
                      isApplied={job.isApplied}
                      onSaveToggle={handleSaveToggle}
                    />
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-white dark:bg-slate-900 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center max-w-2xl mx-auto"
            >
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-950 rounded-md flex items-center justify-center mx-auto mb-3 border border-slate-200 dark:border-slate-800">
                <Bookmark className="w-6 h-6 text-slate-400 dark:text-slate-600" />
              </div>
              <h3 className="text-slate-800 dark:text-slate-200 font-bold text-base mb-1.5">No Saved Jobs Yet</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs mx-auto mb-5">
                Tap the bookmark icon on any job card to save it here for quick reference.
              </p>
              <Button
                onClick={() => router.push('/jobs')}
                className="bg-blue-700 hover:bg-blue-800 text-white rounded-md font-semibold px-5 py-2 flex items-center gap-2 mx-auto"
              >
                Browse Jobs
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SavedJobsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    }>
      <SavedJobsContent />
    </Suspense>
  );
}
