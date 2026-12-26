import type { Metadata } from 'next';
import { siteUrl } from '@/lib/site';

// Metadata is scoped to this route group so sibling routes (a community, a
// post, the admin page) never inherit the /communities canonical.
export const metadata: Metadata = {
  title: 'Career Communities for Job Seekers — Interviews, Roles & Hiring Updates',
  description: 'Join free career communities on JobsDart by technology, career stage, company and country. Connect with peers, share interview experiences, get resume feedback and follow hiring updates.',
  keywords: ['career communities', 'tech job community', 'tech community india', 'recruiter community', 'job seeker forum', 'open tech jobs', 'interview discussion', 'resume feedback community', 'hiring updates', 'jobsdart communities', 'jobs dart'],
  alternates: { canonical: siteUrl('/communities') },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    title: 'Career Communities on JobsDart — Connect With Recruiters & Job Seekers',
    description: 'Join free career communities on JobsDart. Connect with peers, get resume feedback, follow direct hiring posts from recruiters, and discuss interviews with professionals in your field.',
    url: siteUrl('/communities'),
    siteName: 'JobsDart',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: siteUrl('/og-image.png'), width: 1200, height: 630, alt: 'JobsDart' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Career Communities on JobsDart — Connect With Recruiters & Job Seekers',
    description: 'Join free career communities on JobsDart. Connect with peers, get resume feedback, follow direct hiring posts from recruiters, and discuss interviews with professionals in your field.',
    images: [siteUrl('/og-image.png')],
  },
};

export default function CommunitiesBrowseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
