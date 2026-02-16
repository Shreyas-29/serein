"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

const Journal = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "center center"],
    });

    const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [0.5, 1]);

    return (
        <section ref={sectionRef} className="scene min-h-screen bg-(--sand) flex flex-col items-center justify-center p-8 space-y-12">

            <div className="text-center max-w-2xl mx-auto space-y-6">
                <span className="section-badge">The Journal</span>
                <h2 className="text-4xl md:text-5xl font-serif text-(--coffee)">
                    Reflection Matters.
                </h2>
                <p className="text-lg font-sans text-(--brown)/80 leading-relaxed">
                    Stop mindlessly checking boxes. Understand <em>why</em> you do what you do.
                </p>
            </div>

            <motion.div
                style={{ scale, opacity }}
                className="w-full max-w-4xl aspect-4/3 bg-(--cream) rounded-3xl overflow-hidden relative border-8 border-(--sand) origin-center"
            >
                <div className="absolute inset-0 z-20 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cardboard-flat.png')]" />

                <div className="p-12 md:p-24 h-full flex flex-col font-serif text-(--coffee) text-xl md:text-2xl leading-relaxed space-y-8 italic relative z-10">
                    <span className="text-sm font-sans not-italic text-(--brown)/50 uppercase tracking-widest mb-4">Monday, October 14th</span>
                    <p>
                        "Today I felt <span className="text-(--gold) font-bold">grounded</span>. The morning run was hard, but the clarity afterward was worth it..."
                    </p>
                    <p>
                        "I'm noticing a pattern: when I hydrate first thing, I don't reach for my phone immediately."
                    </p>

                    <div className="mt-auto pt-8 border-t border-(--coffee)/10 font-sans not-italic text-sm text-(--brown) flex items-center justify-between">
                        <div className="flex gap-2">
                            <div className="w-2 h-2 rounded-full bg-(--sage)" />
                            <span>Saved to Cloud</span>
                        </div>
                        <span>324 words</span>
                    </div>
                </div>

                <div className="absolute -top-10 -right-10 w-40 h-40 bg-(--coffee)/5 rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-10 w-24 h-24 bg-(--gold)/10 rounded-full blur-2xl" />
            </motion.div>
        </section>
    );
};

export default Journal;
