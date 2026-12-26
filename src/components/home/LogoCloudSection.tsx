"use client";

const row1 = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Apple",
  "Netflix",
  "Stripe",
  "Shopify",
  "Atlassian",
  "Salesforce",
];

const row2 = [
  "Adobe",
  "Airbnb",
  "Uber",
  "Spotify",
  "X",
  "Dropbox",
  "Zoom",
  "LinkedIn",
  "GitHub",
  "Figma",
];

const stats = [
  "Verified Job Listings",
  "Remote & Global Roles",
  "Resume & ATS Checker",
  "Direct Recruiter Outreach",
];

function CompanyPill({ name }: { name: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 flex items-center gap-2.5 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-800 shrink-0">
      <div className="flex items-center justify-center w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200">
        {name.charAt(0)}
      </div>
      <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
        {name}
      </span>
    </div>
  );
}

export function LogoCloudSection() {
  return (
    <section className="bg-slate-50 dark:bg-slate-950 py-8 overflow-hidden border-b border-slate-200 dark:border-slate-800">
      <div className="container-xl mx-auto">
        <h2 className="text-center text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase mb-4">
          Global Companies Hiring
        </h2>

        <div className="relative flex flex-col gap-2.5 overflow-hidden">
          <div className="flex w-max gap-3 animate-marquee">
            {[...row1, ...row1].map((company, i) => (
              <CompanyPill key={`r1-${i}`} name={company} />
            ))}
          </div>

          <div className="flex w-max gap-3 animate-marquee [animation-direction:reverse]">
            {[...row2, ...row2].map((company, i) => (
              <CompanyPill key={`r2-${i}`} name={company} />
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {stats.map((stat, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              {stat}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
