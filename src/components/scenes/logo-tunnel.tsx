"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue, Space_Grotesk } from "next/font/google";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });
const space = Space_Grotesk({ subsets: ["latin"] });

const LogoTunnel = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const stripRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<SVGSVGElement>(null);
    const textLeftRef = useRef<HTMLSpanElement>(null);
    const textRightRef = useRef<HTMLSpanElement>(null);
    const darkSectionRef = useRef<HTMLDivElement>(null);
    const paragraphRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=500%",
                    pin: true,
                    scrub: 1,
                }
            });

            tl.set(containerRef.current, { opacity: 1 });

            const getCenteringDistance = () => {
                if (!logoRef.current) return 0;
                const logoRect = logoRef.current.getBoundingClientRect();
                const logoCenter = logoRect.left + logoRect.width / 2;
                const screenCenter = window.innerWidth / 2;
                return screenCenter - logoCenter;
            };

            tl.to(stripRef.current, {
                x: getCenteringDistance,
                duration: 2,
                ease: "power2.inOut"
            });

            tl.to(logoRef.current, {
                scale: 150,
                duration: 1,
                ease: "power3.in"
            });

            tl.fromTo(darkSectionRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.2 },
                "-=0.5"
            );

            const words = paragraphRef.current?.querySelectorAll(".word");
            if (words) {
                tl.fromTo(words,
                    { opacity: 0.2, color: "#8C6A5D" },
                    {
                        opacity: 1,
                        color: "#F9F7F2",
                        stagger: 0.05,
                        duration: 1
                    }
                );
            }

        }, containerRef);

        return () => ctx.revert();
    }, []);

    const splitText = (text: string) => {
        return text.split(" ").map((word, i) => (
            <span key={i} className="word inline-block mr-[0.25em] transition-colors">{word}</span>
        ));
    };

    return (
        <section ref={containerRef} className="relative h-screen overflow-hidden bg-(--sand) -mt-[100vh] z-30 opacity-0">
            <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden">
                <div className="w-full relative py-2 md:py-4 border-y border-(--coffee) bg-(--sand) z-20">
                    <div ref={stripRef} className="flex items-center justify-start gap-6 md:gap-12 whitespace-nowrap min-w-max px-8">
                        <span ref={textLeftRef} className={`text-6xl md:text-9xl font-bold uppercase tracking-[0.05em] text-(--coffee) opacity-90 pt-3 ${bebas.className}`}>
                            Building Habits Gently Without The Pressure
                        </span>
                        <svg
                            ref={logoRef}
                            viewBox="0 0 100 100"
                            className="w-12 h-12 md:w-20 md:h-20 text-(--coffee) fill-current origin-center shrink-0"
                        >
                            <path d="M50 100C22.4 100 0 77.6 0 50C0 22.4 22.4 0 50 0C77.6 0 100 22.4 100 50C100 77.6 77.6 100 50 100ZM50 8C26.8 8 8 26.8 8 50C8 73.2 26.8 92 50 92C73.2 92 92 73.2 92 50C92 26.8 73.2 8 50 8Z" opacity="0.1" />
                            <path d="M72 34.5C68.5 28.5 62 25 55 25C44 25 38 32 38 42C38 52 48 56 48 62C48 66 45 68 40 68C32 68 28 62 26 56" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                            <path d="M28 65.5C31.5 71.5 38 75 45 75C56 75 62 68 62 58C62 48 52 44 52 38C52 34 55 32 60 32C68 32 72 38 74 44" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                        </svg>
                        <span ref={textRightRef} className={`text-6xl md:text-9xl font-bold uppercase tracking-[0.05em] text-(--coffee) opacity-90 pt-3 ${bebas.className}`}>
                            Of Chasing Those Stressful Daily Streaks
                        </span>
                    </div>
                </div>
                <div
                    ref={darkSectionRef}
                    className="absolute inset-0 z-40 bg-(--coffee) flex items-center justify-center opacity-0 pointer-events-none"
                >
                    <div className="max-w-4xl px-8 text-center">
                        <p ref={paragraphRef} className={`text-3xl md:text-5xl lg:text-6xl leading-[1.2] text-(--sand) ${bebas.className}`}>
                            {splitText("Keep moving. Not because you have to, but because you are alive. Serein helps you find the rhythm in the chaos, turning daily actions into quiet moments of peace.")}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LogoTunnel;
