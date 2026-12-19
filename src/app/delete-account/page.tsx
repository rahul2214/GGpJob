import Link from "next/link";
import { Trash2, ArrowLeft, Mail, Clock, CheckCircle2, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete Account & Data",
  description:
    "Learn how to request deletion of your JobsDart account and associated personal data, what data is removed or retained, and our 30-day retention timeline.",
  alternates: { canonical: siteUrl("/delete-account") },
  openGraph: {
    type: "website",
    url: siteUrl("/delete-account"),
    siteName: "JobsDart",
    title: "JobsDart Account & Data Deletion",
    description:
      "Request deletion of your JobsDart (Veltria) account and personal data.",
    images: [{ url: siteUrl("/og-image.png"), width: 1200, height: 630, alt: "JobsDart" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "JobsDart Account & Data Deletion",
    description:
      "Request deletion of your JobsDart (Veltria) account and personal data.",
    images: [siteUrl("/og-image.png")],
  },
};

const steps = [
  {
    step: "1",
    title: "Send a deletion request by email",
    description:
      'Email us at support@jobsdart.in (or admin@veltria.in) from the email address registered with your JobsDart account using the subject line "Account Deletion Request".',
  },
  {
    step: "2",
    title: "Include your account details",
    description:
      "In your email, include your full name and registered email address (or phone number, if linked) so our support team can verify ownership of your JobsDart account.",
  },
  {
    step: "3",
    title: "Confirmation & 30-day deletion schedule",
    description:
      "Once verified, your JobsDart account is immediately deactivated and scheduled for permanent deletion within 30 days. You will receive an email confirmation once the request is processed.",
  },
];

const deletedData = [
  "Account credentials and authentication profile (name, email address, phone number)",
  "Job Seeker or Recruiter profile details (headline, summary, skills, work history, education)",
  "Uploaded or generated resume content and AI ATS score reports",
  "Saved jobs, job applications, and direct in-app chat messages",
  "Active sessions, notification preferences, and referral metadata",
];

const retainedData = [
  "Payment and credit-pack transaction records (order IDs, invoices, and tax records) where retention is required for financial, accounting, or legal compliance",
  "Minimal fraud-prevention and security audit logs, retained in anonymized or restricted form only as required by applicable law",
];

export default function DeleteAccountPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-slate-950 text-white">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-rose-600/20 border border-rose-500/30 flex items-center justify-center">
              <Trash2 className="w-6 h-6 text-rose-400" />
            </div>
            <div>
              <p className="text-rose-400 text-xs font-bold uppercase tracking-widest mb-1">
                Account &amp; Privacy
              </p>
              <h1 className="text-3xl font-extrabold text-white">
                Delete Your JobsDart Account
              </h1>
            </div>
          </div>
          <p className="text-slate-400 mt-4 leading-relaxed max-w-2xl">
            JobsDart (operated by <span className="text-slate-200 font-semibold">Veltria</span>) allows you to
            request permanent deletion of your account and associated personal data at any time.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        {/* Steps */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            How to Request Account Deletion
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Follow these steps to permanently delete your JobsDart mobile app or web account:
          </p>

          <div className="space-y-5">
            {steps.map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
            <a
              href="mailto:support@jobsdart.in?subject=Account%20Deletion%20Request"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email support@jobsdart.in
            </a>
            <span className="text-xs text-slate-500">
              Grievance Officer:{" "}
              <a href="mailto:admin@veltria.in" className="text-indigo-600 hover:underline font-medium">
                admin@veltria.in
              </a>
            </span>
          </div>
        </section>

        {/* Data Deleted vs Retained */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7">
            <div className="flex items-center gap-2.5 mb-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900">Data That Is Deleted</h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              {deletedData.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7">
            <div className="flex items-center gap-2.5 mb-4">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              <h2 className="text-lg font-bold text-slate-900">Data That May Be Retained</h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              {retainedData.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Retention Period */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Retention Period</h2>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Once your deletion request is verified, your JobsDart account is deactivated immediately and
              all eligible personal data is permanently deleted or anonymized within{" "}
              <span className="font-semibold text-slate-900">30 days</span>. For more details, read our{" "}
              <Link href="/privacy" className="text-indigo-600 hover:underline font-medium">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
