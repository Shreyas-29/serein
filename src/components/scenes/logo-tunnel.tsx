"use client";

import Icons from "@/components/common/icons";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { TUNNEL_TEXT_LEFT, TUNNEL_TEXT_RIGHT, TUNNEL_PARAGRAPH } from "@/constants";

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

            tl.to(containerRef.current, {
                backgroundColor: "#1a0f0a",
                duration: 0.2
            }, "-=0.5");

            tl.fromTo(darkSectionRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.2 },
                "<"
            );

            const words = paragraphRef.current?.querySelectorAll(".word");
            if (words) {
                tl.fromTo(words,
                    { opacity: 0.4, color: "#A8887D" },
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
            <span key={i} className="word inline-block mr-[0.25em] transition-colors">
                {word}
            </span>
        ));
    };

    return (
        <section ref={containerRef} className="relative h-screen overflow-hidden bg-sand z-30 outline outline-coffee-dark">
            <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden">
                <div className="w-full relative py-2 md:py-4 border-y border-coffee bg-sand z-20">
                    <div ref={stripRef} className="flex items-center justify-start gap-6 md:gap-12 whitespace-nowrap min-w-max px-8">
                        <span
                            ref={textLeftRef}
                            className={cn("text-6xl md:text-9xl font-bebas! uppercase tracking-[0.05em] text-coffee opacity-90 pt-3")}>
                            {TUNNEL_TEXT_LEFT}
                        </span>
                        <div ref={logoRef} className="flex items-center justify-center size-14 lg:size-20 bg-transparent border-6 border-coffee/10 rounded-full shrink-0 p-4">
                            <Icons.logo className="size-full" />
                        </div>
                        <span
                            ref={textRightRef}
                            className={cn("text-6xl md:text-9xl font-bebas! uppercase tracking-[0.05em] text-coffee opacity-90 pt-3")}>
                            {TUNNEL_TEXT_RIGHT}
                        </span>
                    </div>
                </div>
                <div
                    ref={darkSectionRef}
                    className="absolute -inset-[2px] z-40 bg-coffee-dark flex items-center justify-center opacity-0 pointer-events-none"
                >
                    <div className="max-w-4xl px-8 text-center">
                        <p
                            ref={paragraphRef}
                            className={cn("text-3xl md:text-5xl lg:text-6xl leading-[1.2] text-sand font-bebas!")}>
                            {splitText(TUNNEL_PARAGRAPH)}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LogoTunnel;
