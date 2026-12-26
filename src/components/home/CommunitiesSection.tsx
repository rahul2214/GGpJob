"use client";

import { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  MessageSquare,
  ArrowRight,
  Compass
} from 'lucide-react';
import { useUser } from '@/contexts/user-context';

const FEATURED_COMMUNITIES = [
  {
    id: "ai-ml-hub",
    name: "AI & ML Engineering",
    category: "Engineering",
    description: "Discuss LLM systems, model deployment, evaluation benchmarks, and open engineering roles.",
    membersCount: "14.8k",
    activeNow: 342,
    topics: ["LLM Systems", "PyTorch", "MLOps"],
    hotTopic: "DeepSeek V3 Architecture & Benchmarks"
  },
  {
    id: "faang-insiders",
    name: "Big Tech Hiring Guild",
    category: "Recruiting",
    description: "Connect with engineering managers and recruiters across top technology companies.",
    membersCount: "28.4k",
    activeNow: 890,
    topics: ["Direct Hiring", "System Design", "Compensation"],
    hotTopic: "Staff Engineer Hiring Thread"
  },
  {
    id: "visa-relocation",
    name: "Global Visa & Relocation",
    category: "Mobility",
    description: "Guidance on H1B, EU Blue Card, UK sponsorship, and international employer lists.",
    membersCount: "19.1k",
    activeNow: 412,
    topics: ["H1B Transfers", "EU Blue Card", "Relocation"],
    hotTopic: "Companies Offering German Visa Sponsorship"
  },
  {
    id: "system-design",
    name: "Distributed Systems & Cloud",
    category: "Engineering",
    description: "Technical discussions on backend architecture, Kafka pipelines, Kubernetes, and database scaling.",
    membersCount: "12.3k",
    activeNow: 215,
    topics: ["Kafka", "Kubernetes", "Microservices"],
    hotTopic: "Multi-Region Payment Architecture"
  }
];

const COMMUNITY_SPOTLIGHTS = [
  {
    id: "direct-hiring",
    title: "Direct Hiring Drops",
    subtitle: "Open positions posted directly by verified recruiters",
    tag: "Direct Access",
    stats: "Updated Daily",
    snippet: {
      author: "Sarah Jenkins · Lead Recruiter @ Stripe",
      time: "2 hours ago",
      text: "Our payments platform team is opening 4 Senior Backend positions (US/Remote). Apply directly for team review.",
      replies: 48,
      likes: 124
    }
  },
  {
    id: "tech-amas",
    title: "Technical AMAs & Workshops",
    subtitle: "Scheduled sessions with Principal Engineers and Tech Leads",
    tag: "Weekly AMAs",
    stats: "Thursday · 6 PM UTC",
    snippet: {
      author: "Alex Rivera · Engineering Director @ OpenAI",
      time: "Scheduled Event",
      text: "Join Thursday's session on Staff Systems Design interviews, including Q&A and portfolio reviews.",
      replies: 192,
      likes: 410
    }
  },
  {
    id: "peer-reviews",
    title: "Peer Code & Resume Reviews",
    subtitle: "Structured feedback on portfolios and resumes from community peers",
    tag: "Peer Feedback",
    stats: "Active Daily",
    snippet: {
      author: "Community Review Panel",
      time: "Active",
      text: "Submit your architecture summary or resume for ATS scoring and peer review from senior engineers.",
      replies: 86,
      likes: 290
    }
  }
];

export function CommunitiesSection() {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState<string>("direct-hiring");

  const joinTarget = user ? '/communities' : '/login';
  const currentSpotlight = COMMUNITY_SPOTLIGHTS.find(s => s.id === activeTab) || COMMUNITY_SPOTLIGHTS[0];

  return (
    <section id="communities" aria-label="Global Professional Communities" className="py-12 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="container-xl">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="section-heading mb-2">
            Professional <span className="text-blue-700 dark:text-blue-400">Communities</span>
          </h2>
          <p className="section-subheading mx-auto">
            Join domain groups, connect with verified hiring teams, and share technical insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {FEATURED_COMMUNITIES.map((comm) => (
            <div
              key={comm.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg p-4 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    {comm.category}
                  </span>
                  <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium">
                    {comm.activeNow} online
                  </span>
                </div>

                <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                  {comm.name}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3 line-clamp-2">
                  {comm.description}
                </p>

                <div className="mb-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-300 truncate">
                  {comm.hotTopic}
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {comm.topics.map((t, idx) => (
                    <span key={idx} className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <Users className="w-3.5 h-3.5 text-slate-500" />
                  {comm.membersCount}
                </div>

                <Link
                  href={joinTarget}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                >
                  Join <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5 md:p-6">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Focused Technical &amp; Career Circles
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                Engage with peers and hiring teams on open roles and interview readiness.
              </p>

              <div className="space-y-2">
                {COMMUNITY_SPOTLIGHTS.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full text-left p-3 rounded-md border transition-colors flex flex-col gap-0.5 ${
                        isActive
                          ? "bg-blue-50 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800"
                          : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      <span className={`text-xs font-semibold ${isActive ? "text-blue-700 dark:text-blue-400" : "text-slate-800 dark:text-slate-200"}`}>
                        {item.title}
                      </span>
                      <p className="text-[11px] text-slate-500 line-clamp-1">
                        {item.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-slate-50 dark:bg-slate-950 rounded-lg p-4 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-3">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{currentSpotlight.tag}</span>
                  <span className="text-[11px] font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                    {currentSpotlight.stats}
                  </span>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md p-3.5 mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded bg-blue-700 text-white flex items-center justify-center font-bold text-xs">
                        {currentSpotlight.snippet.author[0]}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">{currentSpotlight.snippet.author}</p>
                        <p className="text-[10px] text-slate-500">{currentSpotlight.snippet.time}</p>
                      </div>
                    </div>
                    <span className="badge-blue text-[10px]">Verified</span>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed my-2">
                    &ldquo;{currentSpotlight.snippet.text}&rdquo;
                  </p>

                  <div className="flex items-center gap-4 text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-slate-400" /> {currentSpotlight.snippet.replies} Responses
                    </span>
                    <span>{currentSpotlight.snippet.likes} Helpful</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                  <p className="text-xs text-slate-500">
                    Access domain discussions and direct hiring threads.
                  </p>
                  <Link
                    href={joinTarget}
                    className="btn-primary py-1.5 px-4 text-xs whitespace-nowrap w-full sm:w-auto text-center"
                  >
                    Join Communities <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link
            href={joinTarget}
            className="btn-secondary px-5 py-2 text-xs font-semibold"
          >
            Explore All Guilds <Compass className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
          </Link>
        </div>
      </div>
    </section>
  );
}
