"use client";

import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Job } from "@/lib/types";
import { Bookmark } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useUser } from '@/contexts/user-context';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import SkillMatchBadge from '@/components/skill-match-badge';
import { getJobUrl } from '@/lib/job-url';
import { CompanyLogo } from '@/components/ui/company-logo';

interface JobCardProps {
  job: Job;
  isApplied?: boolean;
  hideDetails?: boolean;
  onSaveToggle?: (jobId: string, isCurrentlySaved: boolean) => void;
}

export default function JobCard({ job, isApplied = false, onSaveToggle }: JobCardProps) {
  const { user } = useUser();
  const { toast } = useToast();
  const [saved, setSaved] = useState(job.isSaved || false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setSaved(job.isSaved || false);
  }, [job.isSaved]);

  const handleSaveClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to save jobs.",
        variant: "destructive"
      });
      return;
    }

    if (user.role !== 'Job Seeker') {
      toast({
        title: "Access Restricted",
        description: "Only candidates can save jobs.",
        variant: "destructive"
      });
      return;
    }

    setSaving(true);
    try {
      const method = saved ? 'DELETE' : 'POST';
      const url = saved
        ? `/api/jobs/saved?userId=${user.uuid}&jobId=${job.uuid}`
        : `/api/jobs/saved`;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: saved ? undefined : JSON.stringify({ userId: user.uuid, jobId: job.uuid })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to update bookmark");
      }

      const newSavedState = !saved;
      setSaved(newSavedState);

      toast({
        title: newSavedState ? "Saved to Bookmarks" : "Removed from Bookmarks",
        description: newSavedState ? `"${job.title}" has been saved.` : `"${job.title}" was removed.`,
      });

      if (onSaveToggle) {
        onSaveToggle(job.uuid, newSavedState);
      }
    } catch (err: any) {
      toast({
        title: "Bookmark Failed",
        description: err.message,
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="h-full">
      <Link href={getJobUrl(job)} prefetch={false} className="block h-full">
        <Card className={cn(
          "h-full flex flex-col relative overflow-hidden transition-colors duration-150",
          "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700",
          job.isBoosted && "border-amber-300 dark:border-amber-700"
        )}>
          <CardHeader className="p-3.5 pb-2">
            <div className="flex justify-between items-start gap-2.5">
              <div className="flex items-start gap-2.5 min-w-0 flex-1">
                <CompanyLogo
                  companyName={job.companyName}
                  companyLogo={job.companyLogo || (job as any).company_logo}
                  companyWebsite={job.companyWebsite || (job as any).company_website}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <CardTitle className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug truncate" title={job.title}>
                    {job.title}
                  </CardTitle>
                  <div className="flex items-center gap-1.5 mt-0.5 text-xs text-blue-700 dark:text-blue-400 font-medium truncate">
                    <span className="truncate" title={job.companyName}>{job.companyName}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-grow px-3.5 pb-2 pt-0">
            <div className="flex flex-col space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                <span className="truncate font-medium" title={(job.locations && job.locations.length > 0) ? job.locations.join(', ') : (job.location || 'Not Disclosed')}>
                  {(job.locations && job.locations.length > 0) ? job.locations.join(', ') : (job.location || 'Not Disclosed')}
                </span>
                <span className="truncate font-medium">{job.type || 'Not Disclosed'}</span>
              </div>

              {((job.requiredSkills && job.requiredSkills.length > 0) || (job.skills && job.skills.length > 0) || (job.requirements && job.requirements.length > 0)) && (
                <div className="text-xs text-slate-600 dark:text-slate-300 truncate w-full">
                  {(job.requiredSkills || job.skills || job.requirements || []).join(', ')}
                </div>
              )}

              {user?.role === 'Job Seeker' && (job.requiredSkills || job.requirements || job.skills) && (
                <div className="shrink-0 pt-0.5">
                  <SkillMatchBadge
                    jobSkills={job.requiredSkills || job.skills || job.requirements || []}
                    userSkills={user?.skills || []}
                    size="sm"
                    showTierLabel={false}
                  />
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter className="flex justify-between items-center px-3.5 py-2.5 border-t border-slate-100 dark:border-slate-800/80">
            <div className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              {formatDistanceToNow(new Date(job.postedAt), { addSuffix: true }).replace(/^about\s+/i, '')}
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {job.visaSponsorship && (
                <Badge variant="outline" className="text-sky-700 dark:text-sky-300 font-semibold text-[10px] py-0 px-1.5 rounded">
                  Visa Sponsored
                </Badge>
              )}
              {job.isBoosted && (
                <Badge className="bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800 font-semibold text-[10px] py-0 px-1.5 rounded">
                  Featured
                </Badge>
              )}
              {isApplied && (
                <Badge variant="secondary" className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 font-semibold text-[10px] py-0 px-1.5 rounded">
                  Applied
                </Badge>
              )}
              {user?.role === 'Job Seeker' && (
                <button
                  onClick={handleSaveClick}
                  disabled={saving}
                  className={cn(
                    "p-1 rounded border transition-colors flex items-center justify-center shrink-0 ml-1 bg-white border-slate-200 text-slate-400 hover:text-blue-700 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-500 dark:hover:text-blue-400",
                    saved && "bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/40 dark:border-blue-800 dark:text-blue-400"
                  )}
                  title={saved ? "Remove Bookmark" : "Save Job"}
                >
                  <Bookmark className={cn("w-3 h-3", saved && "fill-blue-700 dark:fill-blue-400")} />
                </button>
              )}
            </div>
          </CardFooter>
        </Card>
      </Link>
    </div>
  );
}
