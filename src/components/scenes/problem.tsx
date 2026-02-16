"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const Problem = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top center",
                    end: "bottom center",
                    scrub: 1,
                }
            });

            tl.fromTo(titleRef.current,
                { y: 100, opacity: 0, filter: "blur(10px)" },
                { y: 0, opacity: 1, filter: "blur(0px)", duration: 1 }
            );

            tl.fromTo(contentRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1 },
                "-=0.5"
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative min-h-screen bg-(--sand) flex flex-col items-center justify-center py-24 z-10">
            <div className="max-w-5xl px-4 text-center space-y-8">
                <span className="text-xs uppercase tracking-[0.3em] text-(--coffee)/40 font-bold">The Problem</span>
                <h2
                    ref={titleRef}
                    className={`text-6xl md:text-8xl lg:text-9xl text-(--coffee) leading-none ${bebas.className}`}
                >
                    THE NOISE OF <br /> THE WORLD.
                </h2>
                <div ref={contentRef} className="max-w-2xl mx-auto space-y-6">
                    <p className="font-sans text-lg md:text-xl text-(--brown) leading-relaxed">
                        We are drowning in notifications, streaks, and artificial pressure.
                        Your growth shouldn't feel like a chore.
                    </p>
                    <div className="w-px h-24 bg-(--coffee)/20 mx-auto" />
                </div>
            </div>
        </section>
    );
};

export default Problem;
