import Link from 'next/link';
import { ArrowRight, Clock, Calendar } from 'lucide-react';

const FEATURED_ARTICLES = [
  {
    slug: 'tech-layoffs-2026-ai-jobs',
    title: 'Tech Layoffs 2026 and AI Jobs: Which Roles Are Shrinking vs Expanding',
    excerpt:
      'An analysis of 2026 tech workforce shifts, comparing commoditized coding roles with demand for systems reliability and AI engineering.',
    category: 'Career Growth',
    readingMinutes: 11,
    publishedAt: 'March 2026',
  },
  {
    slug: 'rag-explained',
    title: 'RAG Explained: What Is Retrieval-Augmented Generation?',
    excerpt:
      'A practical guide to retrieval-augmented generation and how vector indexes supply models with private, real-time context.',
    category: 'Engineering',
    readingMinutes: 9,
    publishedAt: 'March 2026',
  },
  {
    slug: 'how-applicant-tracking-systems-work',
    title: 'How Applicant Tracking Systems Work in 2026 (and How to Pass Them)',
    excerpt:
      'How corporate screening software parses resumes: parser mechanics, keyword scoring, and structured formatting rules.',
    category: 'Job Search',
    readingMinutes: 12,
    publishedAt: 'March 2026',
  },
];

export function LatestArticlesSection() {
  return (
    <section className="py-12 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-3">
          <div>
            <h2 className="section-heading">
              Latest Career &amp; Engineering Guides
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-1 text-sm max-w-2xl">
              Research-backed articles on ATS optimization, technical interviews, and hiring trends.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline shrink-0"
          >
            <span>Browse All Articles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURED_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 p-4 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-3">
                  <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readingMinutes} min read
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 transition-colors line-clamp-2 mb-2">
                  <Link href={`/blog/${article.slug}`}>
                    {article.title}
                  </Link>
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 mb-4">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {article.publishedAt}
                </span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="text-xs font-semibold text-blue-700 dark:text-blue-400 inline-flex items-center gap-1 hover:underline"
                >
                  Read Article
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
