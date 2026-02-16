"use client";

import { Check } from "lucide-react";

const Pricing = () => {
    return (
        <section className="min-h-screen bg-(--cream) px-6 py-24 flex flex-col items-center justify-center space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-6">
                <span className="section-badge">Investment</span>
                <h2 className="text-4xl md:text-5xl font-serif text-(--coffee)">
                    Just One Plan.
                </h2>
                <p className="text-lg font-sans text-(--brown)/80 leading-relaxed">
                    No hidden tiers. No confusion. A lifetime of better habits for less than a single therapy session.
                </p>
            </div>

            <div className="w-full max-w-md bg-(--sand) rounded-3xl p-10 md:p-14 border border-(--gold)/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-(--gold)/5 rounded-bl-full group-hover:bg-(--gold)/10 transition-colors" />

                <div className="flex flex-col items-center text-center space-y-6 mb-10">
                    <span className="text-sm font-sans text-(--brown) uppercase tracking-widest">Yearly Membership</span>
                    <div className="text-6xl font-serif text-(--coffee) flex items-start justify-center">
                        <span className="text-2xl mt-2">$</span>
                        <span>49</span>
                        <span className="text-lg text-(--brown)/60 font-sans mt-4 self-end">/year</span>
                    </div>
                    <span className="text-xs text-(--sage) font-bold bg-(--sage)/10 px-3 py-1 rounded-full">
                        Includes 14-Day Free Trial
                    </span>
                </div>

                <hr className="border-(--coffee)/10 mb-8 w-full" />

                <ul className="space-y-4 text-left w-full pl-4 font-sans text-(--coffee)/80 mb-10">
                    {[
                        "Unlimited Habits",
                        "Detailed Analytics & Insights",
                        "Cloud Sync Across Devices",
                        "Priority Support",
                        "Exclusive Community Access"
                    ].map((feature, i) => (
                        <li key={i} className="flex items-center gap-3">
                            <Check size={16} className="text-(--gold)" />
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>

                <button className="w-full py-4 bg-(--coffee) text-(--sand) rounded-xl font-medium hover:scale-[1.02] transition-all duration-300 cursor-pointer">
                    Start Your Journey
                </button>

                <p className="text-xs text-center text-(--brown)/40 mt-6 md:mt-8">
                    Less than $0.14 per day. Cancel anytime.
                </p>
            </div>
        </section>
    );
};

export default Pricing;
