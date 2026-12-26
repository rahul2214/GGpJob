"use client";

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { X, Menu, FileText, Briefcase, ScanSearch, Users, BookOpen, ArrowLeft, SlidersHorizontal, LogOut, LayoutDashboard } from 'lucide-react';
import { ShareButton } from '@/components/share-button';
import { SaveJobButton } from '@/components/save-job-button';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { JobFilters } from '@/components/job-filters';
import { useUser } from '@/contexts/user-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const navLinks = [
  { href: '/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/communities', label: 'Communities', icon: Users },
  { href: '/ats-score', label: 'ATS Checker', icon: ScanSearch },
  { href: '/resume-builder', label: 'Resume Builder', icon: FileText },
  { href: '/blog', label: 'Blog', icon: BookOpen },
];

export function PublicNavbar() {
  const { user, logout } = useUser();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isJobsPage = pathname === "/jobs";
  const isJobDetailsPage = pathname.startsWith("/jobs/") && pathname !== "/jobs/saved" && pathname !== "/jobs/post" && !pathname.startsWith("/jobs/edit/") && !pathname.startsWith("/jobs/in/") && pathname !== "/jobs/remote";
  const jobSegments = isJobDetailsPage ? pathname.split("?")[0].replace(/^\/jobs\//, '').split('/').filter(Boolean) : [];
  const currentJobId = jobSegments.length > 0 ? jobSegments[jobSegments.length - 1] : null;
  const showBackArrow = isJobsPage || isJobDetailsPage;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-150 w-full bg-white dark:bg-slate-950 border-b ${
      (scrolled || pathname !== '/')
        ? 'border-slate-200 dark:border-slate-800'
        : 'border-slate-100 dark:border-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            {showBackArrow && (
              <button
                onClick={() => router.back()}
                className="md:hidden p-1.5 rounded-md text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Go back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <Link href="/" className={`items-center gap-2 ${(isJobDetailsPage || isJobsPage) ? 'hidden md:flex' : 'flex'}`}>
              <img
                src="/logo.png"
                alt="JobsDart Logo"
                className="h-6 w-auto object-contain"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (!target.src.endsWith('/logo-icon.png')) {
                    target.src = '/logo-icon.png';
                  }
                }}
              />
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center">
                Jobs<span className="text-blue-700 dark:text-blue-400">Dart</span>
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 py-1.5 text-sm font-medium transition-colors hover:text-slate-900 dark:hover:text-white ${
                    isActive ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 outline-none p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  <Avatar className="h-8 w-8 border border-slate-200 dark:border-slate-700">
                    <AvatarImage src={user.profilePhotoUrl || ""} alt={user.name || "User"} />
                    <AvatarFallback className="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 font-bold text-xs">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left hidden lg:block pr-1">
                    <p className="text-xs font-semibold text-slate-800 dark:text-white leading-tight max-w-[120px] truncate">
                      {user.name || "Account"}
                    </p>
                    <p className="text-[10px] text-slate-500 leading-none mt-0.5 capitalize">
                      {user.role || "Job Seeker"}
                    </p>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52 rounded-md border-slate-200 p-1">
                  <DropdownMenuLabel className="font-normal px-2 py-1.5">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-none">{user.name}</p>
                    <p className="text-[11px] text-slate-500 mt-1 truncate">{user.email}</p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="rounded cursor-pointer">
                    <Link href="/" className="flex items-center gap-2">
                      <LayoutDashboard className="w-4 h-4 text-slate-500" />
                      <span>Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => logout()}
                    className="rounded cursor-pointer text-rose-600 focus:text-rose-600 focus:bg-rose-50 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors px-2 py-1.5"
                >
                  Candidate Login
                </Link>
                <Link
                  href="/company/login"
                  className="btn-primary text-sm py-1.5 px-3.5"
                >
                  For Recruiter
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            {isJobsPage && (
              <Sheet>
                <SheetTrigger asChild>
                  <button
                    className="md:hidden p-1.5 rounded-md bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                    aria-label="Filter Jobs"
                    title="Filter Jobs"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                  </button>
                </SheetTrigger>
                <SheetContent side="bottom" className="h-[85vh] rounded-t-lg p-0 overflow-y-auto">
                  <SheetHeader className="p-3 border-b">
                    <SheetTitle className="text-base font-bold text-slate-800 dark:text-slate-200">Filter Jobs</SheetTitle>
                  </SheetHeader>
                  <div className="p-3">
                    <Suspense fallback={<div className="p-4 text-center text-slate-400 text-sm">Loading filters...</div>}>
                      <JobFilters isSheet={true} />
                    </Suspense>
                  </div>
                </SheetContent>
              </Sheet>
            )}
            {isJobDetailsPage && (
              <>
                <SaveJobButton jobUuid={currentJobId || ""} />
                <ShareButton jobId={currentJobId || ""} />
              </>
            )}
            {!isJobsPage && (
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-1.5 rounded-md text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <div className="px-4 py-3 space-y-3">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm ${
                      isActive
                        ? 'bg-slate-100 dark:bg-slate-800 text-blue-700 dark:text-blue-400 font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
            <div className="h-px bg-slate-200 dark:bg-slate-800" />
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 p-2 bg-slate-50 dark:bg-slate-900 rounded-md border border-slate-200 dark:border-slate-800">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.profilePhotoUrl || ""} alt={user.name || "User"} />
                    <AvatarFallback className="bg-blue-50 text-blue-700 font-bold text-xs">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-800 dark:text-white truncate">{user.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/"
                    className="flex items-center justify-center gap-1.5 py-2 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    Dashboard
                  </Link>
                  <button
                    onClick={() => logout()}
                    className="flex items-center justify-center gap-1.5 py-2 rounded-md bg-rose-50 text-rose-600 text-xs font-semibold"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  className="btn-secondary py-2 text-xs text-center"
                >
                  Candidate Login
                </Link>
                <Link
                  href="/company/login"
                  className="btn-primary py-2 text-xs text-center"
                >
                  For Recruiter
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
