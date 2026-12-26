"use client";

import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, ChevronRight, Check, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'framer-motion';

const ROLES = [
    "Engineers",
    "Designers",
    "Product Managers",
    "Data Scientists",
    "DevOps Engineers",
    "Finance Analysts",
    "ML Engineers",
];

const HIRES = [
    { initials: "AK", name: "Ananya K.", role: "Frontend Engineer", company: "Stripe", country: "London" },
    { initials: "JR", name: "James R.", role: "Data Scientist", company: "Google", country: "NYC" },
    { initials: "SC", name: "Sofia C.", role: "Product Manager", company: "Shopify", country: "Toronto" },
    { initials: "TM", name: "Tariq M.", role: "DevOps Lead", company: "Amazon", country: "Dubai" },
    { initials: "CW", name: "Chen W.", role: "ML Engineer", company: "Meta", country: "Singapore" },
];

const FEATURES = [
    "Direct recruiter access",
    "ATS resume checker",
    "Skill-based matching",
    "Global & remote roles",
];

const RECENT_JOBS = [
    { title: "Senior Frontend Engineer", company: "Stripe", location: "Remote · UK", tag: "Full-time", salary: "£90–120K" },
    { title: "Staff Product Designer", company: "Figma", location: "San Francisco, US", tag: "Hybrid", salary: "$140–170K" },
    { title: "Data Scientist II", company: "Netflix", location: "Los Gatos, US", tag: "On-site", salary: "$160–200K" },
    { title: "Engineering Manager", company: "Atlassian", location: "Remote · AUS", tag: "Full-time", salary: "A$180–220K" },
];

function useTypewriter(words: string[], typingSpeed = 70, pause = 2400, deletingSpeed = 40) {
    const [text, setText] = useState(words[0]);
    const [isDeleting, setIsDeleting] = useState(false);
    const [wordIndex, setWordIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(words[0].length);

    useEffect(() => {
        const current = words[wordIndex];
        let timer: NodeJS.Timeout;

        if (!isDeleting && charIndex < current.length) {
            timer = setTimeout(() => setCharIndex(i => i + 1), typingSpeed);
        } else if (!isDeleting && charIndex === current.length) {
            timer = setTimeout(() => setIsDeleting(true), pause);
        } else if (isDeleting && charIndex > 0) {
            timer = setTimeout(() => setCharIndex(i => i - 1), deletingSpeed);
        } else {
            setIsDeleting(false);
            setWordIndex(w => (w + 1) % words.length);
        }

        setText(current.slice(0, charIndex));
        return () => clearTimeout(timer);
    }, [charIndex, isDeleting, wordIndex, words, typingSpeed, pause, deletingSpeed]);

    return text;
}

function AnimatedNumber({ to, suffix = "" }: { to: number; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const duration = 1000;
        const step = 16;
        const increment = to / (duration / step);
        const timer = setInterval(() => {
            start += increment;
            if (start >= to) { setCount(to); clearInterval(timer); }
            else setCount(Math.floor(start));
        }, step);
        return () => clearInterval(timer);
    }, [inView, to]);

    return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export function HeroSection() {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [location, setLocation] = useState("");
    const [hireIdx, setHireIdx] = useState(0);

    const typedRole = useTypewriter(ROLES);

    useEffect(() => {
        const id = setInterval(() => setHireIdx(i => (i + 1) % HIRES.length), 4000);
        return () => clearInterval(id);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const p = new URLSearchParams();
        if (query) p.set("search", query);
        if (location) p.set("location", location);
        router.push(`/jobs?${p.toString()}`);
    };

    const hire = HIRES[hireIdx];

    return (
        <section className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
            <div className="container-xl">
                <div className="grid lg:grid-cols-2 gap-8 items-start py-10 lg:py-14">
                    <div className="space-y-5">
                        <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-bold text-slate-900 dark:text-white tracking-tight">
                            The world is hiring{" "}
                            <br className="hidden sm:block" />
                            <span className="text-blue-700 dark:text-blue-400">
                                {typedRole}
                                <span
                                    className="inline-block w-[2px] h-[0.85em] bg-blue-700 dark:bg-blue-400 align-middle ml-0.5"
                                    style={{ animation: "blink 1s step-end infinite" }}
                                />
                            </span>
                        </h1>

                        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg">
                            Apply directly to verified recruiters worldwide. No middlemen, no spam — real jobs matched to your skills.
                        </p>

                        <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                            {FEATURES.map(f => (
                                <li
                                    key={f}
                                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                                >
                                    <span className="w-4 h-4 rounded border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950 flex items-center justify-center shrink-0">
                                        <Check className="w-2.5 h-2.5 text-blue-700 dark:text-blue-400" />
                                    </span>
                                    {f}
                                </li>
                            ))}
                        </ul>

                        <form onSubmit={handleSearch}>
                            <div className="flex flex-col sm:flex-row bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md overflow-hidden focus-within:border-blue-600 transition-colors">
                                <label className="flex items-center gap-2 flex-1 px-3 py-2.5 border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-700 cursor-text">
                                    <Search className="w-4 h-4 text-slate-400 shrink-0" />
                                    <input
                                        type="text"
                                        value={query}
                                        onChange={e => setQuery(e.target.value)}
                                        placeholder="Job title or keyword"
                                        className="flex-1 w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 border-0 outline-none min-w-0"
                                    />
                                </label>
                                <label className="flex items-center gap-2 flex-1 px-3 py-2.5 border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-700 cursor-text">
                                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                                    <input
                                        type="text"
                                        value={location}
                                        onChange={e => setLocation(e.target.value)}
                                        placeholder="Location or Remote"
                                        className="flex-1 w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 border-0 outline-none min-w-0"
                                    />
                                </label>
                                <button
                                    type="submit"
                                    className="w-full sm:w-auto text-center px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                                >
                                    Search Jobs
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
                                <span className="text-[11px] text-slate-500">Popular:</span>
                                {["Remote", "React Developer", "Product Manager", "Python", "UI Designer"].map(s => (
                                    <button
                                        key={s}
                                        type="button"
                                        onClick={() => { setQuery(s); router.push(`/jobs?search=${encodeURIComponent(s)}`); }}
                                        className="text-[11px] text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 font-medium hover:underline"
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </form>

                        <div className="flex items-center gap-6 pt-3 border-t border-slate-200 dark:border-slate-800">
                            {[
                                { to: 100, suffix: "%", label: "Verified Jobs" },
                                { to: 50, suffix: "+", label: "Tech Categories" },
                                { to: 24, suffix: "/7", label: "ATS Tools" },
                            ].map(stat => (
                                <div key={stat.label}>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                                        <AnimatedNumber to={stat.to} suffix={stat.suffix} />
                                    </p>
                                    <p className="text-xs text-slate-500">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hidden lg:block">
                        <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden bg-white dark:bg-slate-900">
                            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Recent Openings</span>
                                <span className="text-[11px] text-slate-500">Updated live</span>
                            </div>

                            <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                {RECENT_JOBS.map((job) => (
                                    <div
                                        key={job.title}
                                        onClick={() => router.push(`/jobs?search=${encodeURIComponent(job.title)}`)}
                                        className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer group transition-colors"
                                    >
                                        <div className="w-8 h-8 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 flex items-center justify-center text-slate-800 dark:text-slate-200 font-bold text-xs">
                                            {job.company.charAt(0)}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{job.title}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                                {job.company} · {job.location}
                                            </p>
                                        </div>

                                        <div className="text-right shrink-0">
                                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{job.salary}</p>
                                            <span className="inline-block mt-0.5 text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                                {job.tag}
                                            </span>
                                        </div>

                                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-700 transition-colors shrink-0" />
                                    </div>
                                ))}
                            </div>

                            <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900">
                                <span className="text-xs text-slate-500">Verified corporate employers</span>
                                <button
                                    onClick={() => router.push("/jobs")}
                                    className="flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                                >
                                    Browse all jobs
                                    <ChevronRight className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        <div className="mt-3">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={hireIdx}
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -4 }}
                                    transition={{ duration: 0.2 }}
                                    className="flex items-center gap-2.5 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md"
                                >
                                    <div className="w-7 h-7 rounded bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-300 text-xs font-bold shrink-0">
                                        {hire.initials}
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                                        <span className="font-semibold text-slate-800 dark:text-slate-200">{hire.name}</span>
                                        {" "}joined{" "}
                                        <span className="font-semibold text-blue-700 dark:text-blue-400">{hire.company}</span>
                                        {" "}as {hire.role}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
            `}</style>
        </section>
    );
}
