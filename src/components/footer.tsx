import Link from 'next/link';
import { Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-10 border-t border-slate-800">
      <div className="container-xl">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          <div className="md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-lg tracking-tight mb-3 text-white">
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
              <span>Jobs<span className="text-blue-400">Dart</span></span>
            </Link>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Career growth and recruitment platform by Veltria. Connect directly with recruiters, check ATS compatibility, and explore verified openings.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://www.instagram.com/jobsdartofficial"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JobsDart Official Instagram Profile"
                className="w-8 h-8 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/company/veltria"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JobsDart Official LinkedIn Page"
                className="w-8 h-8 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-xs uppercase tracking-wider">Top Job Roles</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/jobs?category=software-engineering" className="hover:text-white transition-colors">Software Engineering Jobs</Link></li>
              <li><Link href="/jobs?category=frontend" className="hover:text-white transition-colors">Frontend Developer Roles</Link></li>
              <li><Link href="/jobs?category=backend" className="hover:text-white transition-colors">Backend Engineer Jobs</Link></li>
              <li><Link href="/jobs?category=ai-ml" className="hover:text-white transition-colors">AI &amp; Machine Learning Jobs</Link></li>
              <li><Link href="/jobs?category=product-management" className="hover:text-white transition-colors">Product Management Roles</Link></li>
              <li><Link href="/jobs?category=devops" className="hover:text-white transition-colors">DevOps &amp; Cloud Jobs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-xs uppercase tracking-wider">Jobs by Location</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/jobs?location=Bengaluru" className="hover:text-white transition-colors">Jobs in Bengaluru</Link></li>
              <li><Link href="/jobs?location=Hyderabad" className="hover:text-white transition-colors">Jobs in Hyderabad</Link></li>
              <li><Link href="/jobs?location=Pune" className="hover:text-white transition-colors">Jobs in Pune</Link></li>
              <li><Link href="/jobs?location=Gurugram" className="hover:text-white transition-colors">Jobs in Gurugram</Link></li>
              <li><Link href="/jobs?location=Remote" className="hover:text-white transition-colors">Remote Work Opportunities</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-xs uppercase tracking-wider">Resources &amp; Tools</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/jobs" className="hover:text-white transition-colors">Browse All Global Jobs</Link></li>
              <li><Link href="/ats-score" className="hover:text-white transition-colors">Free ATS Resume Checker</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Career Blog &amp; Guides</Link></li>
              <li><Link href="/resume-builder" className="hover:text-white transition-colors">Resume Builder Tool</Link></li>
              <li><Link href="/communities" className="hover:text-white transition-colors">Tech &amp; Career Communities</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-xs uppercase tracking-wider">Account &amp; Legal</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link href="/refund" className="hover:text-white transition-colors">Refund &amp; Cancellation</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Candidate Sign In</Link></li>
              <li><Link href="/signup" className="hover:text-white transition-colors">Create Free Account</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>
            <p>&copy; {new Date().getFullYear()} JobsDart (Veltria). All rights reserved.</p>
            <p className="mt-1 text-slate-500">
              Supported by advertising partners to keep career tools accessible.
            </p>
          </div>
          <p className="text-slate-500 shrink-0">
            Global Recruitment Platform
          </p>
        </div>
      </div>
    </footer>
  );
}
