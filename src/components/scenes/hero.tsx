"use client";

import GridBackground from "@/components/layout/grid-background";
import { ARCHETYPES, HERO_COLORS } from "@/constants";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

const Hero = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const animationStageRef = useRef<HTMLDivElement>(null);
    const centerCardRef = useRef<HTMLDivElement>(null);
    const spreadCardsRef = useRef<HTMLDivElement[]>([]);
    const logoRef = useRef<HTMLHeadingElement>(null);
    const taglineRef = useRef<HTMLParagraphElement>(null);


    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();

            mm.add({
                isMobile: "(max-width: 767px)",
                isDesktop: "(min-width: 768px)"
            }, (context) => {
                const { isMobile } = context.conditions as { isMobile: boolean };

                const responsiveCircleRadius = isMobile ? -140 : -180;
                const responsiveScale = isMobile ? 1.25 : 1.6;
                const responsiveGap = isMobile ? 0.32 : 0.20;

                const tl = gsap.timeline({
                    defaults: { ease: "power3.inOut" }
                });

                const circleCards = gsap.utils.toArray(".circle-card") as HTMLDivElement[];
                const mainCard = centerCardRef.current;
                const spreadCards = spreadCardsRef.current;
                const animationStage = animationStageRef.current;
                const logo = logoRef.current;
                const tagline = taglineRef.current;

                const isFirstLoad = !sessionStorage.getItem("serein-hero-animated");
                const loaderActive = !sessionStorage.getItem("serein-loaded");

                // Set responsive radius via CSS variable
                gsap.set(containerRef.current, {
                    "--radius": isMobile ? "-140px" : "-180px"
                } as any);

                if (!isFirstLoad) {
                    gsap.set(circleCards.slice(1), { scale: 0, opacity: 0 });
                    gsap.set(mainCard, { y: 0, x: 0, scale: responsiveScale, opacity: 1 });
                    gsap.set(".main-card-inner", { rotateY: 180 });
                    gsap.set(animationStage, { top: "35%" });
                    gsap.set(logo, { scale: 1, y: 0, opacity: 1, filter: "blur(0px)", visibility: "visible" });
                    gsap.set(tagline, { y: 0, opacity: 1 });
                    gsap.set(containerRef.current, { autoAlpha: 1 });

                    gsap.set(spreadCards, {
                        scale: responsiveScale,
                        opacity: (i) => isMobile && (i === 0 || i === 3) ? 0 : 1,
                        x: (i) => {
                            const screenW = window.innerWidth;
                            const gap = screenW * responsiveGap;
                            if (i === 1) return -gap;
                            if (i === 0) return isMobile ? 0 : -gap * 2;
                            if (i === 2) return gap;
                            if (i === 3) return isMobile ? 0 : gap * 2;
                            return 0;
                        }
                    });

                    const spreadInner = spreadCards.map(el => el?.querySelector(".spread-card-inner")).filter(Boolean);
                    gsap.set(spreadInner, { rotateY: 180 });

                    return;
                }

                sessionStorage.setItem("serein-hero-animated", "true");

                gsap.set(circleCards, { scale: 0, opacity: 0 });
                gsap.set(spreadCards, { scale: 0, opacity: 0, x: 0 });
                gsap.set(logo, {
                    scale: 0.1,
                    opacity: 0,
                    filter: "blur(20px)",
                    y: 50,
                    visibility: "visible"
                });
                gsap.set(tagline, { y: 20, opacity: 0 });
                gsap.set(containerRef.current, { autoAlpha: 0 });

                const startDelay = loaderActive ? 1.8 : 0.5;

                tl.to(containerRef.current, { autoAlpha: 1, duration: 0.1 }, startDelay);

                tl.to(logo, {
                    opacity: 0.8,
                    filter: "blur(10px)",
                    y: 0,
                    scale: 0.15,
                    duration: 1.2,
                    ease: "power2.out"
                }, startDelay);

                const sequenceIndices = [1, 2, 3, 4, 5, 6, 7, 0];
                const animationTargets = sequenceIndices.map(i => i === 0 ? mainCard : circleCards[i]);

                tl.to(animationTargets, {
                    scale: isMobile ? 0.8 : 1,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.5,
                    ease: "back.out(1.2)"
                }, "-=0.2");

                tl.to(logo, {
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 1.2,
                    ease: "power2.out"
                }, "<");

                tl.to({}, { duration: 0.2 });

                const subCards = circleCards.slice(1);

                tl.to(subCards, {
                    scale: 0,
                    opacity: 0,
                    stagger: { amount: 0.2, from: "end" },
                    duration: 0.4
                });

                tl.to(mainCard, {
                    y: 0, x: 0,
                    scale: responsiveScale,
                    duration: 1.2,
                    ease: "expo.inOut"
                }, "<");

                tl.to(animationStage, {
                    top: "35%",
                    duration: 1.2,
                    ease: "power3.inOut"
                }, "<");

                tl.to(".main-card-inner", {
                    rotateY: 180,
                    duration: 0.8,
                    ease: "power2.inOut"
                }, "<+=0.2");

                tl.to(spreadCards, {
                    scale: responsiveScale,
                    opacity: (i) => isMobile && (i === 0 || i === 3) ? 0 : 1,
                    x: (i) => {
                        const screenW = window.innerWidth;
                        const gap = screenW * responsiveGap;
                        if (i === 1) return -gap;
                        if (i === 0) return isMobile ? 0 : -gap * 2;
                        if (i === 2) return gap;
                        if (i === 3) return isMobile ? 0 : gap * 2;
                        return 0;
                    },
                    stagger: 0.05,
                    duration: 1.2,
                    ease: "power4.out"
                }, "-=0.2");

                const spreadInner = spreadCards.map(el => el.querySelector(".spread-card-inner"));
                tl.to(spreadInner, {
                    rotateY: 180,
                    stagger: 0.05,
                    duration: 1.0,
                    ease: "power2.out"
                }, "<");

                tl.to(logo, {
                    scale: 1,
                    y: 0,
                    filter: "blur(0px)",
                    duration: 1.5,
                    ease: "expo.inOut"
                }, "<");

                tl.to(tagline, {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: "power2.out"
                }, "-=0.2");
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative h-[calc(100dvh-64px)] overflow-hidden flex flex-col items-center justify-end">

            <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
                <GridBackground />
            </div>

            <div
                ref={animationStageRef}
                className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-[45%] w-full flex items-center justify-center pointer-events-none perspective-distant"
            >
                <div className="relative w-[800px] h-[800px] flex items-center justify-center">

                    <div
                        ref={centerCardRef}
                        className="circle-card main-card absolute z-40 w-20 h-28 perspective-1000 origin-center opacity-0"
                        style={{ transform: `rotate(0deg) translateY(var(--radius)) scale(1)` }}
                    >
                        <div className="main-card-inner w-full h-full relative transform-style-3d transition-transform duration-700">
                            <div className="absolute inset-0 bg-[#4B3621] backface-hidden flex items-center justify-center">
                                <svg className="absolute inset-0 w-full h-full" style={{ stroke: "#F9F7F2", opacity: 0.2 }}>
                                    <line x1="50%" y1="0" x2="50%" y2="100%" strokeWidth="0.5" />
                                    <line x1="0" y1="50%" x2="100%" y2="50%" strokeWidth="0.5" />
                                    <circle cx="50%" cy="50%" r="20%" fill="none" strokeWidth="0.5" />
                                </svg>
                                <span className="absolute top-1.5 right-1.5 text-[8px] text-[#F9F7F2] font-bold font-space">
                                    08
                                </span>
                            </div>
                            <div
                                className="absolute inset-0 bg-[#F9F7F2] backface-hidden flex flex-col justify-between p-1.5"
                                style={{ transform: "rotateY(180deg)" }}
                            >
                                <div className="flex justify-between items-start text-[#4B3621]">
                                    <span className="text-[8px] tracking-tight font-extrabold space">
                                        FCS
                                    </span>
                                    <span className="text-[8px] tracking-tight font-extrabold space">
                                        04
                                    </span>
                                </div>
                                <div className="flex flex-1 flex-col items-center justify-end">
                                    <span className="font-serif font-bold text-[10px] text-[#1f1f1f] uppercase tracking-tight">
                                        Focus
                                    </span>
                                    <div className="text-center pb-1">
                                        <p className="text-[6px] text-[#5D4037] uppercase tracking-widest leading-none">
                                            Deep Work
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {[1, 2, 3, 4, 5, 6, 7].map((i) => {
                        const angle = i * 45;
                        const colorSeq = [HERO_COLORS.coffee, HERO_COLORS.clay, HERO_COLORS.sand];
                        const bg = colorSeq[i % 3];
                        const lineColor = "#F9F7F2";

                        return (
                            <div
                                key={i}
                                className="circle-card absolute w-20 h-28 flex items-center justify-center opacity-0 z-30 origin-center"
                                style={{ transform: `rotate(${angle}deg) translateY(var(--radius)) rotate(0deg)` }}
                            >
                                <div className="w-full h-full relative flex items-center justify-center overflow-hidden" style={{ backgroundColor: bg }}>
                                    <svg className="absolute inset-0 w-full h-full" style={{ stroke: lineColor, opacity: 0.3 }}>
                                        <line x1="50%" y1="0" x2="50%" y2="100%" strokeWidth="0.5" />
                                        <line x1="0" y1="50%" x2="100%" y2="50%" strokeWidth="0.5" />
                                        <circle cx="50%" cy="50%" r="20%" fill="none" strokeWidth="0.5" />
                                    </svg>
                                    <span className="absolute top-1.5 right-1.5 text-[8px] font-extrabold text-[#F9F7F2]">
                                        {i < 10 ? `0${i}` : i}
                                    </span>
                                </div>
                            </div>
                        );
                    })}

                    {ARCHETYPES.map((card, i) => (
                        <div
                            key={`spread-${card.id}`}
                            ref={el => { if (el) spreadCardsRef.current[i] = el }}
                            className="absolute w-20 h-28 perspective-1000 z-20 opacity-0"
                        >
                            <div className="spread-card-inner w-full h-full relative transform-style-3d">
                                <div
                                    className="absolute inset-0 backface-hidden flex items-center justify-center"
                                    style={{ backgroundColor: card.backColor }}
                                >
                                    <svg className="absolute inset-0 w-full h-full" style={{ stroke: "#F9F7F2", opacity: 0.2 }}>
                                        <line x1="50%" y1="0" x2="50%" y2="100%" strokeWidth="0.5" />
                                        <line x1="0" y1="50%" x2="100%" y2="50%" strokeWidth="0.5" />
                                        <circle cx="50%" cy="50%" r="20%" fill="none" strokeWidth="0.5" />
                                    </svg>
                                </div>
                                <div
                                    className="absolute inset-0 bg-[#F9F7F2] backface-hidden flex flex-col justify-between p-1.5"
                                    style={{ transform: "rotateY(180deg)" }}
                                >
                                    <div className="flex justify-between items-start text-[#4B3621]">
                                        <span className="text-[8px] tracking-tight font-extrabold">
                                            {card.code}
                                        </span>
                                        <span className="text-[8px] tracking-tight font-extrabold">
                                            {card.number}
                                        </span>
                                    </div>
                                    <div className="flex flex-1 flex-col items-center justify-end">
                                        <span className="font-serif font-bold text-[10px] text-[#1f1f1f] uppercase tracking-tight">
                                            {card.label}
                                        </span>
                                        <div className="text-center pb-1">
                                            <p className="text-[6px] text-[#5D4037] uppercase tracking-widest leading-none">
                                                {card.footerText}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>

            <div className="w-full text-center relative z-40 flex flex-col items-center justify-end gap-10">
                <div className="overflow-hidden h-6">
                    <p ref={taglineRef} className="font-sans text-[9px] md:text-xs tracking-[0.15em] text-coffee opacity-0 uppercase font-medium">
                        The Journal for Minds that Wander
                    </p>
                </div>
                <div className="relative flex justify-center">
                    <span
                        ref={logoRef}
                        className="text-[18vw] leading-[0.6] tracking-[-0.015em] text-coffee select-none pointer-events-none origin-bottom font-bebas! invisible"
                    >
                        SEREIN
                    </span>
                </div>
            </div>

        </section>
    );
};

export default Hero;
