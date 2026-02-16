"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqsContent = [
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

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="bg-(--sand) px-6 py-24 flex flex-col items-center justify-center space-y-12">
            <h2 className="text-3xl font-serif text-(--coffee) mb-8">Common Questions</h2>

            <div className="w-full max-w-2xl space-y-4">
                {faqsContent.map((faq, index) => (
                    <div key={index} className="border-b border-(--coffee)/10 pb-4">
                        <button
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="flex justify-between items-center w-full py-4 text-left font-sans font-medium text-(--coffee) hover:text-(--gold) transition-colors"
                        >
                            <span className="text-lg">{faq.question}</span>
                            {openIndex === index ? (
                                <Minus className="text-(--gold)" />
                            ) : (
                                <Plus className="text-(--coffee)/40" />
                            )}
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <p className="pb-4 text-(--brown)/80 font-sans leading-relaxed">
                                {faq.answer}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQ;
