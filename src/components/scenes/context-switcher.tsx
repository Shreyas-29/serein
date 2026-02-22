"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";
import { cn } from "@/lib/utils";
import { Sun, Focus, Moon } from "lucide-react";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const contexts = [
    {
        id: "morning",
        title: "MORNING ARCHITECTURE",
        desc: "High energy, low friction. Setup your environment for immediate action.",
        color: "#e6dfd6", // sand
        textColor: "#2C1810",
        icon: Sun
    },
    {
        id: "focus",
        title: "DEEP WORK FOCUS",
        desc: "Block the noise. Enter a state of unbreakable momentum.",
        color: "#8C6A5D", // brown/clay
        textColor: "#e6dfd6",
        icon: Focus
    },
    {
        id: "evening",
        title: "EVENING PROTOCOL",
        desc: "Wind down. Reflect on the data, reset the space for tomorrow.",
        color: "#1a0f0a", // Matches Echoes bg perfectly
        textColor: "#e6dfd6",
        icon: Moon
    }
];

const ContextSwitcher = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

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

            // The line continues to draw down through this section
            tl.fromTo(lineRef.current,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    transformOrigin: "top center",
                    ease: "none",
                    duration: 3
                },
                0
            );

            // Animate through the contexts
            contexts.forEach((context, i) => {
                if (i === 0) return; // Skip the first one as it's the default state

                const startTime = i;

                // Change background color
                tl.to(bgRef.current, {
                    backgroundColor: context.color,
                    duration: 0.5,
                    ease: "power2.inOut"
                }, startTime - 0.5);

                // Crossfade text content
                tl.to(`.context-content-${i - 1}`, {
                    opacity: 0,
                    y: -20,
                    duration: 0.4,
                    ease: "power2.in"
                }, startTime - 0.4);

                tl.fromTo(`.context-content-${i}`,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        ease: "power2.out"
                    },
                    startTime
                );

                // Update icon ring rotations
                tl.to(`.icon-ring`, {
                    rotation: i * 120,
                    duration: 1,
                    ease: "power3.inOut"
                }, startTime - 0.5);
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden z-30">
            {/* Animated Background */}
            <div ref={bgRef} className="absolute inset-0 bg-(--sand) transition-colors duration-500"></div>

            {/* The dotted background line */}
            <div className="absolute top-0 bottom-0 left-[24px] md:left-1/2 md:-translate-x-1/2 w-px border-l border-dashed border-black/20 pointer-events-none z-10 transition-colors"></div>

            {/* The animated solid line */}
            <div
                ref={lineRef}
                className="absolute top-0 bottom-0 left-[24px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-(--coffee) pointer-events-none z-20 mix-blend-difference" // mix blend makes it visible on all backgrounds
            ></div>

            <div className="relative z-30 w-full h-full flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto px-6 md:px-12 pt-20">

                {/* Visual Graphic Left/Top */}
                <div className="md:w-1/2 flex justify-center md:justify-end md:pr-24 mb-8 md:mb-0 pl-[24px] md:pl-0">
                    <div className="relative w-40 h-40 md:w-64 md:h-64 rounded-full border border-black/10 flex items-center justify-center">
                        <div className="icon-ring absolute inset-0 rounded-full border-[3px] border-dashed border-black/20" style={{ transformOrigin: "center center" }}></div>
                        <div className="absolute w-full h-full animate-[spin_60s_linear_infinite]">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-black/40 rounded-full blur-[1px]"></div>
                        </div>
                        {/* Dynamic Icons */}
                        <div className="relative overflow-hidden w-16 h-16 flex items-center justify-center">
                            {contexts.map((ctx, i) => {
                                const Icon = ctx.icon;
                                return (
                                    <div
                                        key={ctx.id}
                                        className={cn(
                                            `absolute inset-0 flex items-center justify-center context-content-${i}`,
                                            i === 0 ? "opacity-100" : "opacity-0"
                                        )}
                                    >
                                        <Icon className="w-12 h-12 mix-blend-difference opacity-80" strokeWidth={1.5} />
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Text Content Right/Bottom */}
                <div className="md:w-1/2 w-full pl-12 md:pl-24 text-left relative h-[250px] md:h-[200px] flex flex-col justify-center">
                    {contexts.map((ctx, i) => (
                        <div
                            key={ctx.id}
                            className={cn(
                                `absolute left-10 md:left-24 right-0 flex flex-col context-content-${i}`,
                                i === 0 ? "opacity-100 relative left-0 md:left-0" : "opacity-0 z-0 pointer-events-none"
                            )}
                        >
                            <span className="text-xs md:text-sm font-bold tracking-[0.2em] mb-3 uppercase mix-blend-difference opacity-50">
                                Environment Design
                            </span>
                            <h2 className={cn("text-5xl md:text-7xl leading-[0.85] tracking-tight uppercase mix-blend-difference opacity-90", bebas.className)}>
                                {ctx.title}
                            </h2>
                            <p className="mt-4 text-base md:text-lg mix-blend-difference opacity-70 max-w-sm">
                                {ctx.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ContextSwitcher;
