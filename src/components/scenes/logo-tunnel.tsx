"use client";

import Icons from "@/components/utils/icons";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

const LogoTunnel = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const stripRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);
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
                        <span
                            ref={textLeftRef}
                            className={cn("text-6xl md:text-9xl font-bebas uppercase tracking-[0.05em] text-(--coffee) opacity-90 pt-3")}>
                            Building Habits Gently Without The Pressure
                        </span>
                        <div ref={logoRef} className="flex items-center justify-center size-14 lg:size-20 bg-transparent border-6 border-coffee/10 rounded-full shrink-0 p-4 font-bebas">
                            <Icons.logo className="size-full" />
                        </div>
                        <span
                            ref={textRightRef}
                            className={cn("text-6xl md:text-9xl font-bebas uppercase tracking-[0.05em] text-(--coffee) opacity-90 pt-3")}>
                            Of Chasing Those Stressful Daily Streaks
                        </span>
                    </div>
                </div>
                <div
                    ref={darkSectionRef}
                    className="absolute inset-0 z-40 bg-(--coffee) flex items-center justify-center opacity-0 pointer-events-none"
                >
                    <div className="max-w-4xl px-8 text-center">
                        <p
                            ref={paragraphRef}
                            className={cn("text-3xl md:text-5xl lg:text-6xl leading-[1.2] text-(--sand) font-bebas")}>
                            {splitText("Keep moving. Not because you have to, but because you are alive. Serein helps you find the rhythm in the chaos, turning daily actions into quiet moments of peace.")}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LogoTunnel;
