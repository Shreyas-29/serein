"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";
import { cn } from "@/lib/utils";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const progressionSteps = [
    { label: "Phase I", title: "THE AWAKENING", desc: "Recognizing the noise. Choosing to step away from distraction and toward intention." },
    { label: "Phase II", title: "THE ARCHITECTURE", desc: "Designing an environment where the right choices are effortless." },
    { label: "Phase III", title: "THE MOMENTUM", desc: "Stacking habits to build a reliable, autonomous system of action." },
];

const ProgressionPath = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const stepsRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        if (stepsRef.current.length === 0) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(lineRef.current,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    transformOrigin: "top center",
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top bottom", // trigger when top of section hits bottom of screen
                        end: "bottom center",
                        scrub: true,
                    }
                }
            );

            stepsRef.current.forEach((step, i) => {
                if (!step) return;
                const textElements = step.querySelector(".step-content");
                const dot = step.querySelector(".step-dot");

                if (textElements) {
                    gsap.fromTo(textElements,
                        { opacity: 0, y: 30, filter: "blur(4px)" },
                        {
                            opacity: 1, y: 0, filter: "blur(0px)",
                            duration: 1.2, ease: "power2.out",
                            scrollTrigger: {
                                trigger: step,
                                start: "top 75%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    );
                }

                if (dot) {
                    gsap.fromTo(dot,
                        { scale: 0.3, opacity: 0 },
                        {
                            scale: 1, opacity: 1,
                            duration: 0.6,
                            ease: "back.out(2)",
                            scrollTrigger: {
                                trigger: step,
                                start: "top 75%",
                                toggleActions: "play none none reverse"
                            }
                        }
                    );
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full bg-(--sand) pt-12 pb-48 md:pt-24 md:pb-[30vh] z-20 overflow-hidden">
            {/* Dashed background line */}
            <div className="absolute top-0 bottom-0 left-[24px] md:left-1/2 md:-translate-x-1/2 w-px border-l border-dashed border-(--brown)/40 pointer-events-none z-10"></div>

            {/* Animated solid line */}
            <div
                className="absolute top-0 bottom-0 left-[24px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-(--coffee) pointer-events-none z-20"
                ref={lineRef}
            />

            <div className="relative max-w-6xl mx-auto px-6 md:px-12 flex flex-col gap-24 md:gap-40 z-30 pt-16">
                {progressionSteps.map((step, i) => {
                    const isLeft = i % 2 === 0;
                    return (
                        <div
                            key={i}
                            className={cn(
                                "flex items-center relative w-full",
                                "justify-end", // Mobile defaults right content
                                isLeft ? "md:justify-start" : "md:justify-end"
                            )}
                            ref={el => { if (el) stepsRef.current[i] = el; }}
                        >
                            {/* The Node Dot */}
                            <div className={cn(
                                "absolute w-10 h-10 md:w-12 md:h-12 rounded-full bg-(--sand) border-4 border-(--coffee) z-40 step-dot flex items-center justify-center",
                                "left-[4px] md:left-auto", // Center the dot exactly on line
                                isLeft ? "md:right-0 md:translate-x-1/2" : "md:left-0 md:-translate-x-1/2" // For desktop it lives on edge of the half container
                            )}>
                                <span className={cn("text-(--coffee) text-lg md:text-xl", bebas.className)}>
                                    0{i + 1}
                                </span>
                            </div>

                            {/* Text Content */}
                            <div className={cn(
                                "step-content w-[calc(100%-48px)] md:w-1/2 max-w-xl",
                                isLeft ? "md:pr-24 text-left md:text-right" : "md:pl-24 text-left"
                            )}>
                                <div className={cn(
                                    "w-12 h-[2px] bg-(--brown)/40 mb-6",
                                    isLeft ? "md:ml-auto md:mr-0 ml-0 mr-auto" : "ml-0"
                                )}></div>

                                <span className={cn(
                                    "text-(--brown) text-xs md:text-sm font-semibold uppercase mb-4 block"
                                )}>
                                    {step.label}
                                </span>

                                <h3 className={cn("text-5xl md:text-7xl text-(--coffee) mb-6 leading-[0.85] uppercase tracking-tight", bebas.className)}>
                                    {step.title}
                                </h3>

                                <p className={cn(
                                    "text-(--coffee)/70 leading-relaxed font-sans text-[15px] md:text-lg max-w-sm",
                                    isLeft ? "md:text-right ml-auto" : "md:text-left"
                                )}>
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default ProgressionPath;
