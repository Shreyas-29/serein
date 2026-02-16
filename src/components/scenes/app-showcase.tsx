"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";
import { Brain, Layers, LineChart, ChevronRight } from "lucide-react";
import Image from "next/image";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const features = [
    { title: "Identity-Based", desc: "Track who you're becoming, not just what you do. Shift metrics from output to outcome.", icon: Brain },
    { title: "Environment", desc: "Design your space. Make the right choice easy with tools to optimize your surroundings.", icon: Layers },
    { title: "Habit Stacking", desc: "Chain habits together. Build unbreakable momentum without relying on willpower.", icon: LineChart },
    { title: "Reflection", desc: "Review your data. Iterate your system. Continuous improvement, visualized.", icon: ChevronRight },
];

const AppShowcase = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const stickyRef = useRef<HTMLDivElement>(null);
    const phoneRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=320%", // Tightened significantly
                    pin: true,
                    scrub: 1,
                }
            });

            const cards = cardsRef.current?.querySelectorAll(".feature-card");
            if (cards) {
                // Reveal in Z-pattern: Top L -> Top R -> Bottom L -> Bottom R
                const sequence = [0, 1, 2, 3];
                sequence.forEach((index, i) => {
                    const card = cards[index];
                    const isLeft = index === 0 || index === 2;
                    tl.fromTo(card,
                        { opacity: 0, x: isLeft ? -40 : 40 },
                        { opacity: 1, x: 0, duration: 1, ease: "power2.out" },
                        i === 0 ? "0" : ">-=0.4"
                    );
                    tl.to({}, { duration: 0.5 }); // Hold each
                });
            }

            tl.to({}, { duration: 1 }); // Final hold

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative bg-(--sand) pt-32 pb-0">
            {/* 1. Header & Description (Normal Scroll) */}
            <div className="max-w-4xl mx-auto px-4 text-center mb-0">
                <h2 className={`text-[#2C1810] text-5xl md:text-8xl ${bebas.className} mb-6 tracking-tight leading-[0.9]`}>
                    YOUR SYSTEM, ANYWHERE.
                </h2>
                <p className="text-[#2C1810]/60 font-serif max-w-xl mx-auto text-base md:text-xl leading-relaxed">
                    A guided methodology designed to regulate your focus, deepen clarity, and bring structure to your daily life.
                </p>
                <div className="mt-10">
                    <button className="bg-[#2C1810] text-[#F9F7F2] px-10 py-4 rounded-full uppercase tracking-widest text-xs font-bold hover:opacity-90 transition-all pointer-events-auto">
                        Download App
                    </button>
                </div>
            </div>

            {/* 2. Sticky Showcase Section */}
            <div ref={stickyRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                <div className="relative w-full max-w-7xl px-4 flex items-center justify-center h-full">

                    {/* Cards Container - Fixed Pairs Aligned with Phone */}
                    <div ref={cardsRef} className="absolute inset-0 z-20 pointer-events-none">

                        {/* Top Pair: horizontally aligned, wider apart */}
                        <div className="absolute top-[20%] left-0 right-0 flex justify-between px-[5%] md:px-[10%]">
                            {/* Card 1: Identity (L-Top) */}
                            <div className="feature-card opacity-0 max-w-[200px] bg-white p-5 rounded-xl border border-[#2C1810]/5 text-left">
                                <div className="w-8 h-8 bg-[#2C1810]/5 rounded-lg flex items-center justify-center mb-3">
                                    <Brain className="text-[#2C1810] w-4 h-4" />
                                </div>
                                <h3 className={`text-xl text-[#2C1810] ${bebas.className} mb-1`}>{features[0].title}</h3>
                                <p className="text-[#2C1810]/60 text-[10px] md:text-xs font-sans leading-relaxed">{features[0].desc}</p>
                            </div>

                            {/* Card 2: Environment (R-Top) */}
                            <div className="feature-card opacity-0 max-w-[200px] bg-white p-5 rounded-xl border border-[#2C1810]/5 text-left">
                                <div className="w-8 h-8 bg-[#2C1810]/5 rounded-lg flex items-center justify-center mb-3">
                                    <Layers className="text-[#2C1810] w-4 h-4" />
                                </div>
                                <h3 className={`text-xl text-[#2C1810] ${bebas.className} mb-1`}>{features[1].title}</h3>
                                <p className="text-[#2C1810]/60 text-[10px] md:text-xs font-sans leading-relaxed">{features[1].desc}</p>
                            </div>
                        </div>

                        {/* Bottom Pair: horizontally aligned, closer to mobile */}
                        <div className="absolute bottom-[20%] left-0 right-0 flex justify-center gap-[340px] md:gap-[420px]">
                            {/* Card 3: Habit Stacking (L-Bottom) */}
                            <div className="feature-card opacity-0 max-w-[200px] bg-white p-5 rounded-xl border border-[#2C1810]/5 text-left">
                                <div className="w-8 h-8 bg-[#2C1810]/5 rounded-lg flex items-center justify-center mb-3">
                                    <LineChart className="text-[#2C1810] w-4 h-4" />
                                </div>
                                <h3 className={`text-xl text-[#2C1810] ${bebas.className} mb-1`}>{features[2].title}</h3>
                                <p className="text-[#2C1810]/60 text-[10px] md:text-xs font-sans leading-relaxed">{features[2].desc}</p>
                            </div>

                            {/* Card 4: Reflection (R-Bottom) */}
                            <div className="feature-card opacity-0 max-w-[200px] bg-white p-5 rounded-xl border border-[#2C1810]/5 text-left">
                                <div className="w-8 h-8 bg-[#2C1810]/5 rounded-lg flex items-center justify-center mb-3">
                                    <ChevronRight className="text-[#2C1810] w-4 h-4" />
                                </div>
                                <h3 className={`text-xl text-[#2C1810] ${bebas.className} mb-1`}>{features[3].title}</h3>
                                <p className="text-[#2C1810]/60 text-[10px] md:text-xs font-sans leading-relaxed">{features[3].desc}</p>
                            </div>
                        </div>
                    </div>

                    {/* Centered Phone Mockup - Fixed height container to prevent cutoff */}
                    <div ref={phoneRef} className="relative z-10 w-[260px] h-[520px] md:w-[300px] md:h-[600px] flex items-center justify-center pointer-events-none">
                        <Image
                            src="/images/mockup.png"
                            alt="Serein App"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AppShowcase;
