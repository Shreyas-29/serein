"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";
import { cn } from "@/lib/utils";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const testimonials = [
    {
        quote: [
            "\"Serein completely removed friction.",
            "I stopped fighting myself & started",
            "moving with clarity every day.\""
        ],
        author: "ALEX M.",
        role: "Software Engineer"
    },
    {
        quote: [
            "\"The environment design tools alone",
            "changed everything. Now, the right",
            "choices are finally the easiest ones.\""
        ],
        author: "SARAH J.",
        role: "Product Designer"
    },
    {
        quote: [
            "\"No more stress or guilt",
            "over broken daily streaks.",
            "Just deep, focused motion.\""
        ],
        author: "DAVID L.",
        role: "Technical Writer"
    },
    {
        quote: [
            "\"I finally understand how to stack",
            "my habits seamlessly. It feels like my",
            "day is running on autopilot now.\""
        ],
        author: "ELENA R.",
        role: "Startup Founder"
    }
];

const Echoes = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const quotesRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=200%",
                    pin: true,
                    scrub: 1,
                }
            });

            testimonials.forEach((_, i) => {
                const el = quotesRef.current[i];
                if (!el) return;

                const qLines = el.querySelectorAll(".quote-line");
                const qAuthor = el.querySelector(".quote-author-role");

                tl.fromTo(el,
                    {
                        opacity: 0,
                        filter: "blur(12px)",
                    },
                    {
                        opacity: 1,
                        filter: "blur(0px)",
                        duration: 1.2,
                        ease: "power2.out"
                    },
                    i === 0 ? "" : "-=0.4"
                );

                if (qLines.length > 0) {
                    tl.fromTo(qLines,
                        { y: "120%" },
                        {
                            y: "0%",
                            duration: 1.2,
                            stagger: 0.15,
                            ease: "power4.out"
                        },
                        "<"
                    );
                }

                if (qAuthor) {
                    tl.fromTo(qAuthor,
                        { y: "120%" },
                        { y: "0%", duration: 1.2, ease: "power4.out" },
                        "<+=0.4"
                    );
                }

                // Hold it there
                tl.to({}, { duration: 0.3 });

                // Fade out softly IF it's not the last quote
                if (i < testimonials.length - 1) {
                    tl.to(el, {
                        opacity: 0,
                        filter: "blur(8px)",
                        duration: 0.8,
                        ease: "power2.inOut"
                    });

                    if (qLines.length > 0) {
                        tl.to(qLines, {
                            y: "-120%",
                            duration: 0.8,
                            stagger: 0.1,
                            ease: "power3.in"
                        }, "<");
                    }

                    if (qAuthor) {
                        tl.to(qAuthor, {
                            y: "-120%",
                            duration: 0.8,
                            ease: "power3.in"
                        }, "<+=0.1");
                    }
                } else {
                    // For the last quote, just add a dummy duration to the timeline 
                    // so it stays on screen while the user finishes scrolling the section
                    tl.to({}, { duration: 1.2 });
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full bg-[#1a0f0a] flex items-center justify-center overflow-hidden z-20">
            <div className="absolute inset-0 w-full h-full pointer-events-none flex flex-col items-center justify-center">
                {testimonials.map((test, i) => (
                    <div
                        key={i}
                        ref={(el) => {
                            quotesRef.current[i] = el;
                        }}
                        style={{ opacity: 0 }}
                        className="absolute w-full px-6 md:px-12 flex justify-center max-w-4xl"
                    >
                        <div className="flex flex-col items-center text-center w-full">

                            <div className="flex flex-col items-center w-full mb-8">
                                {test.quote.map((line, lineIdx) => (
                                    <div key={lineIdx} className="overflow-hidden pb-1 md:pb-2 w-full text-center flex justify-center">
                                        <p className="quote-line inline-block max-w-[90vw] md:max-w-4xl text-3xl md:text-5xl lg:text-5xl text-[#e6dfd6] leading-none px-4 md:px-0">
                                            {line}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="overflow-hidden pb-4">
                                <div className="quote-author-role flex flex-col items-center gap-1">
                                    <span className={cn("text-xl md:text-2xl text-sand/80 tracking-wider font-bebas")}>
                                        {test.author}
                                    </span>
                                    <span className="text-xs uppercase tracking-wider text-sand/60">
                                        {test.role}
                                    </span>
                                </div>
                            </div>

                        </div>
                    </div>
                ))}
            </div>

            <div className="absolute top-16 md:top-24 w-full text-center px-6 opacity-30">
                <p className="text-[#e6dfd6] font-semibold uppercase tracking-wide text-xs">
                    Echoes
                </p>
            </div>
        </section>
    );
};

export default Echoes;
