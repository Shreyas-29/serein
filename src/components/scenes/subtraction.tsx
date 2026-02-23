"use client";

import { WORDS_TO_SUBTRACT as wordsToSubtract } from "@/constants";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

const Subtraction = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const wordsRef = useRef<(HTMLHeadingElement | null)[]>([]);
    const finalRef = useRef<HTMLParagraphElement>(null);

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
                    duration: wordsToSubtract.length * 2
                },
                0
            );

            wordsRef.current.forEach((word, index) => {
                if (!word) return;

                const startTime = (index * 2) + 0.5;

                tl.to(word, {
                    opacity: 0.1,
                    filter: "blur(10px)",
                    scale: 0.95,
                    duration: 1.5,
                    ease: "power2.inOut"
                }, startTime);
            });

            tl.fromTo(finalRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 2, ease: "power3.out" },
                ">-=1"
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full bg-sand overflow-hidden flex flex-col justify-between z-40">
            <div className="absolute top-0 bottom-0 left-[24px] md:left-1/2 md:-translate-x-1/2 w-px border-l border-dashed border-[#8C6A5D]/30 pointer-events-none z-10"></div>

            <div
                ref={lineRef}
                className="absolute top-0 bottom-0 left-[24px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-coffee pointer-events-none z-30"
            ></div>

            <div className="text-center w-full px-6 pt-16 md:pt-20 mt-safe relative z-40">
                <span className="text-[#8C6A5D] bg-sand px-6 py-2 font-semibold uppercase tracking-[0.2em] text-xs md:text-sm inline-block shadow-[0_0_20px_20px_#e6dfd6]">
                    What We Left Behind
                </span>
            </div>

            <div className="flex flex-col items-center justify-center grow gap-4 relative z-40 w-full px-4 md:px-12 py-8">
                {wordsToSubtract.map((word, index) => {
                    const isLeft = index % 2 === 0;
                    return (
                        <div key={word} className={cn("w-full flex", isLeft ? "md:w-1/2 md:self-start justify-center md:justify-end md:pr-12" : "md:w-1/2 md:self-end justify-center md:justify-start md:pl-12")}>
                            <h2
                                ref={(el) => {
                                    wordsRef.current[index] = el;
                                }}
                                className="text-[3.5rem] md:text-7xl lg:text-8xl xl:text-9xl text-coffee bg-sand font-bebas tracking-tight uppercase transition-all inline-block px-4 md:px-8 py-2 md:py-0 leading-none shadow-[0_0_15px_15px_#e6dfd6]"
                            >
                                {word}
                            </h2>
                        </div>
                    );
                })}
            </div>

        </section>
    );
};

export default Subtraction;
