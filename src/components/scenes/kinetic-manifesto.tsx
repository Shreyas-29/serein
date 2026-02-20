"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";
import { cn } from "@/lib/utils";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const KineticManifesto = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const words = textRef.current?.querySelectorAll(".word");
            if (!words) return;

            gsap.fromTo(words,
                { color: "transparent" },
                {
                    color: "#e6dfd6", // Match --sand explicitly to render safely on top of #2C1810
                    stagger: 0.1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 75%",
                        end: "center center",
                        scrub: 1,
                    }
                }
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    const text = "THE NOISE STOPS HERE. A COMPLETELY FRICTION-FREE SYSTEM DESIGNED FOR UNBREAKABLE MOMENTUM.";
    const words = text.split(" ");

    return (
        <section
            ref={containerRef}
            className="relative min-h-[60vh] md:min-h-[80vh] w-full flex items-center justify-center py-24 md:py-48 z-40 overflow-hidden"
            style={{ backgroundColor: "#2C1810" }} // Explicit background to prevent CSS var rendering issues
        >
            <div className="max-w-6xl px-6 md:px-12 text-center md:text-left z-10 relative">
                <h1 ref={textRef} className={cn("text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] tracking-tight", bebas.className)}>
                    {words.map((word, i) => (
                        <span
                            key={i}
                            className="word inline-block mr-3 md:mr-6 mb-2"
                            style={{
                                WebkitTextStroke: "2px rgba(230, 223, 214, 0.4)", // Outline always visible in light sand
                                color: "transparent" // Inner color starts empty
                            }}
                        >
                            {word}
                        </span>
                    ))}
                </h1>
            </div>

            {/* Subtle background noise */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[url('/images/noise.png')] mix-blend-overlay"></div>
        </section>
    );
};

export default KineticManifesto;
