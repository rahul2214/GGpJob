"use client";

import { Star } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { useEffect } from 'react';

const reviews = [
    { name: "Arjun P.", role: "Frontend Dev", company: "Meta", text: "Got a direct response from the recruiter within 20 minutes. Context on the team's stack helped me prepare for the interview.", date: "2 days ago", rating: 5, location: "London, UK" },
    { name: "Sarah J.", role: "Data Scientist", company: "Stripe", text: "Much more direct than cold outreach. Application stage tracking kept everything transparent.", date: "1 week ago", rating: 5, location: "Toronto, CA" },
    { name: "Rahul M.", role: "Lead Recruiter", company: "Google", text: "Candidate profiles are structured and complete, which cuts down screening time significantly.", date: "2 weeks ago", rating: 5, location: "Bangalore, IN" },
    { name: "Emily C.", role: "Backend Eng", company: "Netflix", text: "Direct application and messaging with the hiring team worked smoothly from submission to offer.", date: "1 month ago", rating: 5, location: "San Francisco, US" },
    { name: "Ken T.", role: "UI/UX Designer", company: "Apple", text: "Clean interface and clear requirements. Found my current role directly through a design lead here.", date: "1 month ago", rating: 5, location: "Tokyo, JP" }
];

export function ReviewsSection() {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: 'start',
        dragFree: true
    });

    useEffect(() => {
        if (!emblaApi) return;
        const interval = setInterval(() => {
            emblaApi.scrollNext();
        }, 4000);
        return () => clearInterval(interval);
    }, [emblaApi]);

    return (
        <section className="py-12 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
            <div className="container-xl">
                <div className="text-center max-w-2xl mx-auto mb-8">
                    <h2 className="section-heading mb-2">
                        Trusted by <span className="text-blue-700 dark:text-blue-400">Candidates</span> &amp; Recruiters
                    </h2>
                    <p className="section-subheading mx-auto">
                        Feedback from candidates and hiring managers using the platform globally.
                    </p>
                </div>

                <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
                    <div className="flex gap-4 py-1">
                        {reviews.map((review, index) => (
                            <div
                                key={index}
                                className="flex-[0_0_85%] sm:flex-[0_0_45%] lg:flex-[0_0_32%] min-w-0"
                            >
                                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 h-full flex flex-col">
                                    <div className="flex gap-1 mb-3">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                                        ))}
                                    </div>

                                    <p className="text-slate-700 dark:text-slate-300 text-xs leading-relaxed mb-4 flex-1">
                                        &ldquo;{review.text}&rdquo;
                                    </p>

                                    <div className="flex items-center gap-2.5 mt-auto pt-3 border-t border-slate-100 dark:border-slate-800">
                                        <div className="w-8 h-8 rounded bg-blue-700 flex items-center justify-center text-white font-bold text-xs shrink-0">
                                            {review.name[0]}
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-900 dark:text-white text-xs">{review.name}</h4>
                                            <p className="text-[11px] text-blue-700 dark:text-blue-400 font-medium">{review.role} · {review.company}</p>
                                            <p className="text-[10px] text-slate-500">{review.location} · {review.date}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
