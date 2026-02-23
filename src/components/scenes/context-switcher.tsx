"use client";

import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Moon, Sun } from "lucide-react";
import { useEffect, useRef } from "react";

const contexts = [
    {
        id: "morning",
        title: "MORNING RITUAL",
        desc: "High energy, low friction. Setup your environment for immediate action.",
        color: "#e6dfd6",
        textColor: "#2C1810",
        icon: Sun
    },
    {
        id: "evening",
        title: "EVENING PROTOCOL",
        desc: "Wind down. Reflect on the data, reset the space for tomorrow.",
        color: "#1a0f0a",
        textColor: "#e6dfd6",
        icon: Moon
    }
];

const ContextSwitcher = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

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

            tl.fromTo(lineRef.current,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    transformOrigin: "top center",
                    ease: "none",
                    duration: 2
                },
                0
            );

            contexts.forEach((context, i) => {
                if (i === 0) return;

                const startTime = i;

                tl.to(bgRef.current, {
                    backgroundColor: context.color,
                    duration: 0.5,
                    ease: "power2.inOut"
                }, startTime - 0.5);

                tl.to(".theme-ring", {
                    borderColor: i >= 1 ? "rgba(230,223,214,0.3)" : "rgba(44,24,16,0.3)",
                    duration: 0.5,
                    ease: "power2.inOut"
                }, startTime - 0.5);

                tl.to(".theme-dot", {
                    backgroundColor: i >= 1 ? "#e6dfd6" : "#2C1810",
                    duration: 0.5,
                    ease: "power2.inOut"
                }, startTime - 0.5);

                tl.to(`.text-content-${i - 1}`, {
                    opacity: 0,
                    y: -20,
                    duration: 0.4,
                    ease: "power2.in"
                }, startTime - 0.4);

                tl.fromTo(`.text-content-${i}`,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        ease: "power2.out"
                    },
                    startTime
                );

                tl.to(".text-content-wrapper", {
                    color: i >= 1 ? "#e6dfd6" : "#2C1810",
                    duration: 0.5,
                    ease: "power2.inOut"
                }, startTime - 0.5);

                tl.to(`.icon-content-${i - 1}`, {
                    opacity: 0,
                    scale: 0.5,
                    duration: 0.4,
                    ease: "power2.in"
                }, startTime - 0.4);

                tl.fromTo(`.icon-content-${i}`,
                    { opacity: 0, scale: 0.5 },
                    {
                        opacity: 1,
                        scale: 1,
                        duration: 0.4,
                        ease: "power2.out"
                    },
                    startTime
                );

                tl.to(`.icon-ring`, {
                    rotation: i * 180,
                    duration: 1,
                    ease: "power3.inOut"
                }, startTime - 0.5);

                tl.to(".theme-dotted-line", {
                    borderColor: i >= 1 ? "rgba(230,223,214,1)" : "rgba(0,0,0,0.2)",
                    duration: 0.5
                }, startTime - 0.5);

                tl.to(".theme-solid-line", {
                    backgroundColor: i >= 1 ? "#e6dfd6" : "#2C1810",
                    duration: 0.5
                }, startTime - 0.5);
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden z-30">
            <div ref={bgRef} className="absolute inset-0 bg-(--sand) transition-colors duration-500"></div>

            <div className="theme-dotted-line absolute top-0 bottom-0 left-[24px] md:left-1/2 md:-translate-x-1/2 w-px border-l border-dashed border-black/20 pointer-events-none z-10 transition-colors"></div>

            <div
                ref={lineRef}
                className="theme-solid-line absolute top-0 bottom-0 left-[24px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-(--coffee) pointer-events-none z-20"
            ></div>

            <div className="relative z-30 w-full h-full flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto px-6 md:px-12 pt-20">

                <div className="md:w-1/2 flex justify-center md:justify-end md:pr-24 mb-8 md:mb-0 pl-[24px] md:pl-0">
                    <div className="relative w-40 h-40 md:w-64 md:h-64 rounded-full border border-black/10 flex items-center justify-center">
                        <div className="icon-ring theme-ring absolute inset-0 rounded-full border-[3px] border-dashed border-[#2C1810]/30" style={{ transformOrigin: "center center" }}></div>
                        <div className="absolute w-full h-full animate-[spin_60s_linear_infinite]">
                            <div className="theme-dot absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#2C1810] rounded-full shadow-md"></div>
                        </div>
                        <div className="relative overflow-hidden w-16 h-16 flex items-center justify-center">
                            {contexts.map((ctx, i) => {
                                const Icon = ctx.icon;
                                return (
                                    <div
                                        key={ctx.id}
                                        className={cn(
                                            `absolute inset-0 flex items-center justify-center icon-content-${i}`,
                                            i === 0 ? "opacity-100 scale-100" : "opacity-0 scale-50"
                                        )}
                                        style={{ color: i >= 1 ? "#e6dfd6" : "#2C1810" }}
                                    >
                                        <Icon className="w-12 h-12 opacity-80" strokeWidth={1.5} />
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                <div className="text-content-wrapper md:w-1/2 w-full pl-12 md:pl-24 text-left relative h-[250px] md:h-[200px] flex flex-col justify-center">
                    {contexts.map((ctx, i) => (
                        <div
                            key={ctx.id}
                            className={cn(
                                `absolute left-10 md:left-24 right-0 flex flex-col text-content-${i}`,
                                i === 0 ? "opacity-100 relative left-0 md:left-0" : "opacity-0 z-0 pointer-events-none"
                            )}
                        >
                            <span className="text-xs md:text-sm font-bold tracking-[0.2em] mb-3 uppercase">
                                Environment Design
                            </span>
                            <h2 className={cn(
                                "text-5xl md:text-7xl leading-[0.85] tracking-tight uppercase font-bebas",
                                i === 1 && "text-sand!"
                            )}>
                                {ctx.title}
                            </h2>
                            <p className="mt-4 text-base md:text-lg max-w-sm">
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
