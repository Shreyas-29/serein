"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
    {
        question: "Is this scientific?",
        answer: "Yes. Serein is built on the principles of Atomic Habits and behavioral psychology. We focus on cues, identity, and immediate rewards."
    },
    {
        question: "Can I track unlimited habits?",
        answer: "Absolutely. Our premium plan allows for unlimited habit tracking, journals, and data export."
    },
    {
        question: "How is this different from other apps?",
        answer: "Most apps are glorified checklists. Serein is a ritual builder. We combine tracking with reflection and identity-based reinforcement."
    },
    {
        question: "Is my data private?",
        answer: "Your data is yours. We do not sell your data to third parties. Everything is encrypted and secure."
    }
];

const MinimalFAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="bg-[#e6dfd6] py-32 px-6 md:px-12">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-12">
                    <div className="md:w-1/3">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-[#2C1810]/40 font-bold block mb-4">
                            Support
                        </span>
                        <h2 className="text-5xl font-bebas text-[#2C1810] leading-none uppercase">
                            Common <br /> Questions
                        </h2>
                    </div>

                    <div className="md:w-2/3 space-y-px">
                        {faqs.map((faq, i) => (
                            <div key={i} className="border-b border-[#2C1810]/10">
                                <button
                                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                    className="w-full flex items-center justify-between py-8 text-left group"
                                >
                                    <span className="text-xl md:text-2xl font-bebas text-[#2C1810] uppercase tracking-tight">
                                        {faq.question}
                                    </span>
                                    <div className={cn(
                                        "transition-transform duration-500",
                                        openIndex === i ? "rotate-45" : "rotate-0"
                                    )}>
                                        <Plus className="w-5 h-5 text-[#2C1810]" />
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {openIndex === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-8 text-lg text-[#2C1810]/70 max-w-lg leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MinimalFAQ;
