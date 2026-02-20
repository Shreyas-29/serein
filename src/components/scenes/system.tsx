"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";
import { cn } from "@/lib/utils";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const principles = [
    { title: "Identity", subtitle: "Who you're becoming" },
    { title: "Environment", subtitle: "Your space shapes you" },
    { title: "Habits", subtitle: "Momentum without willpower" },
    { title: "Reflection", subtitle: "Iterate your system" }
];

const System = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const circlesRef = useRef<HTMLDivElement>(null);
    const principlesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top center",
                    end: "center center",
                    scrub: 1,
                }
            });

            // Animate concentric circles expanding
            const circles = circlesRef.current?.querySelectorAll(".circle");
            if (circles) {
                circles.forEach((circle, i) => {
                    tl.fromTo(circle,
                        { scale: 0, opacity: 0 },
                        { scale: 1, opacity: 0.6, duration: 0.8, ease: "power2.out" },
                        i * 0.08
                    );
                });
            }

            // Animate principles in
            const priciples = principlesRef.current?.querySelectorAll(".principle");
            if (priciples) {
                priciples.forEach((principle, i) => {
                    const angle = (i / 4) * Math.PI * 2 - Math.PI / 2;
                    const offsetX = Math.cos(angle) * 80;
                    const offsetY = Math.sin(angle) * 80;

                    tl.fromTo(principle,
                        { opacity: 0, x: offsetX, y: offsetY },
                        { opacity: 1, x: 0, y: 0, duration: 1, ease: "power3.out" },
                        0.2 + i * 0.12
                    );
                });
            }
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative min-h-screen w-full bg-(--sand) flex items-center justify-center overflow-hidden z-10 pt-20 pb-20">
            <div className="relative w-full h-full flex flex-col items-center justify-center px-4">

                {/* Title */}
                <div className="text-center mb-32 pointer-events-none">
                    <h2 className={cn(
                        "text-coffee text-5xl md:text-6xl tracking-tight leading-[0.9] mb-4",
                        bebas.className,
                    )}>
                        The System
                    </h2>
                    <p className="text-coffee/50 text-sm md:text-base max-w-md mx-auto">
                        Four pillars, one approach
                    </p>
                </div>

                {/* Concentric Circles */}
                <div ref={circlesRef} className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div
                            key={i}
                            className="circle absolute border border-coffee/20"
                            style={{
                                width: `${120 + i * 80}px`,
                                height: `${120 + i * 80}px`,
                                borderRadius: "50%",
                            }}
                        />
                    ))}
                </div>

                {/* Principles Positioned Radially */}
                <div ref={principlesRef} className="relative z-20 w-96 h-96 flex items-center justify-center">
                    {principles.map((principle, i) => {
                        const angle = (i / 4) * Math.PI * 2 - Math.PI / 2;
                        const radius = 160;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;

                        return (
                            <div
                                key={i}
                                className="principle absolute w-40 flex flex-col items-center justify-center text-center"
                                style={{
                                    left: "50%",
                                    top: "50%",
                                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                                }}
                            >
                                <div className="w-14 h-14 rounded-full border border-coffee/30 flex items-center justify-center mb-4">
                                    <span className={cn("text-sm font-bold text-coffee/70", bebas.className)}>
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                </div>
                                <h3 className={cn("text-xl text-coffee mb-2", bebas.className)}>
                                    {principle.title}
                                </h3>
                                <p className="text-xs text-coffee/50 leading-relaxed">
                                    {principle.subtitle}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default System;
