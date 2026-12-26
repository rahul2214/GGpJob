"use client";

import { useState, useEffect, useRef } from 'react';
import { Send } from 'lucide-react';

export function ChatWidget() {
    const [messages, setMessages] = useState([
        { sender: "recruiter", text: "Hi Rahul, I reviewed your application. Your full-stack experience aligns well. Could you share your availability for a screening call?", time: "10:14 AM" },
        { sender: "seeker", text: "Hi Rohan, thanks for reaching out. I am available tomorrow afternoon or Friday morning. My updated resume is attached in the portal.", time: "10:16 AM" },
        { sender: "recruiter", text: "Thank you. I have logged your interview availability and shared your profile with the engineering hiring manager.", time: "10:18 AM" }
    ]);
    const [inputVal, setInputVal] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputVal.trim()) return;

        const newMsg = {
            sender: "seeker",
            text: inputVal.trim(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, newMsg]);
        setInputVal("");
        setIsTyping(true);

        setTimeout(() => {
            setIsTyping(false);
            const replies = [
                "Added that note to your candidate profile.",
                "Received. I will coordinate with the hiring manager and send a calendar invite.",
                "Thank you. We will update your application status once reviewed.",
                "Confirmed. Looking forward to speaking with you."
            ];
            const randomReply = replies[Math.floor(Math.random() * replies.length)];
            setMessages(prev => [...prev, {
                sender: "recruiter",
                text: randomReply,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        }, 1000);
    };

    useEffect(() => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    return (
        <section id="chat-showcase" aria-label="Direct In-App Chat Features" className="py-12 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
            <div className="container-xl">
                <div className="grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-800 order-last lg:order-first">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-3">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded bg-blue-700 flex items-center justify-center text-white font-bold text-xs">
                                    RK
                                </div>
                                <div>
                                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                                        Rohan K.
                                    </h3>
                                    <p className="text-[11px] text-slate-500">Talent Acquisition Lead · Google</p>
                                </div>
                            </div>
                            <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-[10px] font-semibold px-2 py-0.5 rounded">
                                Active Thread
                            </span>
                        </div>

                        <div
                            ref={scrollContainerRef}
                            className="space-y-2.5 h-[240px] overflow-y-auto pr-1"
                        >
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`p-2.5 rounded-md text-xs max-w-[85%] ${
                                        msg.sender === "seeker"
                                            ? "bg-blue-700 text-white ml-auto"
                                            : "bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 mr-auto"
                                    }`}
                                >
                                    <p className="leading-relaxed">{msg.text}</p>
                                    <span className={`text-[10px] mt-1 block text-right ${msg.sender === "seeker" ? "text-blue-200" : "text-slate-400"}`}>{msg.time}</span>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md px-3 py-2 text-xs text-slate-500 w-max">
                                    Typing...
                                </div>
                            )}
                        </div>

                        <form onSubmit={handleSendMessage} className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex gap-2">
                            <input
                                type="text"
                                placeholder="Write a message to recruiter..."
                                value={inputVal}
                                onChange={e => setInputVal(e.target.value)}
                                className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md px-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                            />
                            <button
                                type="submit"
                                className="bg-blue-700 hover:bg-blue-800 text-white rounded-md px-3 flex items-center justify-center transition-colors"
                            >
                                <Send className="w-3.5 h-3.5" />
                            </button>
                        </form>
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                        <h2 className="section-heading">
                            Communicate Directly with{" "}
                            <span className="text-blue-700 dark:text-blue-400">Hiring Recruiters</span>
                        </h2>
                        <p className="section-subheading">
                            Message recruiters directly, ask questions about active roles, and receive status updates in one workspace.
                        </p>

                        <div className="space-y-3 pt-2">
                            {[
                                { title: "Role & Stack Clarity", desc: "Confirm team structure, expectations, and requirements prior to interviewing." },
                                { title: "Transparent Application Progress", desc: "Track every stage of your application with structured status updates." },
                                { title: "Verified Recruiter Accounts", desc: "Company domains and recruiter profiles are verified before posting." }
                            ].map((feat, idx) => (
                                <div key={idx} className="flex gap-3 items-start">
                                    <div className="w-7 h-7 rounded bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-400 text-xs font-bold shrink-0 mt-0.5">
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{feat.title}</h4>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{feat.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
