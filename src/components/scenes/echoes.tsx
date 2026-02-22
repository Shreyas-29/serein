"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";
import { cn } from "@/lib/utils";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const testimonials = [
    {
        quote: "Serein completely removed friction. I stopped fighting myself & started moving with clarity every day.",
        author: "ALEX M.",
        role: "Software Engineer"
    },
    {
        quote: "The environment design tools alone changed everything. Now, the right choices are finally the easiest ones.",
        author: "SARAH J.",
        role: "Product Designer"
    },
    {
        quote: "I finally let go the guilt from missed days. Now I just focus on the quiet rhythm of continuous progress.",
        author: "DAVID L.",
        role: "Technical Writer"
    },
    {
        quote: "I finally understand how to stack my habits seamlessly. It feels like my day is running on autopilot now.",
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
                    end: "+=300%",
                    pin: true,
                    scrub: 1,
                }
            });

            testimonials.forEach((_, i) => {
                if (!quotesRef.current[i]) return;

                tl.fromTo(quotesRef.current[i],
                    {
                        opacity: 0,
                        filter: "blur(12px)",
                    },
                    {
                        opacity: 1,
                        filter: "blur(0px)",
                        duration: 1.5,
                        ease: "power2.out"
                    }
                );

                // Hold it there
                tl.to({}, { duration: 0.8 });

                // Fade out softly IF it's not the last quote
                if (i < testimonials.length - 1) {
                    tl.to(quotesRef.current[i], {
                        opacity: 0,
                        filter: "blur(8px)",
                        duration: 1.2,
                        ease: "power2.inOut"
                    });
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
                        className="absolute w-full px-6 md:px-12 flex flex-col items-center text-center max-w-4xl"
                    >
                        <p className="w-full max-w-[90vw]md:max-w-4xl text-3xl md:text-5xl lg:text-5xl text-[#e6dfd6] text-balance leading-tight mb-8 mx-auto px-4 md:px-0 line-clamp-3">
                            {test.quote}
                        </p>
                        <div className="flex flex-col items-center absolute -bottom-12 gap-1">
                            <span className={cn("text-xl md:text-2xl text-sand/80 tracking-wider font-bebas")}>
                                {test.author}
                            </span>
                            <span className="text-xs uppercase tracking-wider text-sand/60">
                                {test.role}
                            </span>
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
