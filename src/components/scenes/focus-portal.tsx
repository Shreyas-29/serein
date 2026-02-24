"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MANIFESTO_WORDS, PORTAL_SUBTITLE, PROBLEMS } from "@/constants";

const splitManifesto = (text: string) => {
    return text.split(/\s+/).map((word, i) => {
        let className = "word inline-block mr-[0.3em] relative opacity-0 translate-y-10";
        if (word === "BLACK") className += " target-black";
        if (word === "HOLE.") className += " target-hole";
        return (
            <span key={i} className={className} data-word={word}>
                {word}
            </span>
        );
    });
};

const FocusPortal = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const portalRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const problemsRef = useRef<HTMLDivElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=150%",
                    pin: true,
                    scrub: 1,
                }
            });

            tl.fromTo(portalRef.current,
                { clipPath: "inset(100% 40% 0% 40%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power1.inOut" }
            );

            const allWords = textRef.current?.querySelectorAll(".word");
            if (allWords && allWords.length > 0) {
                tl.fromTo(allWords,
                    { opacity: 0, y: 40 },
                    { opacity: 1, y: 0, stagger: 0.02, duration: 0.8, ease: "power2.out" },
                    "<0.2"
                );
            }

            tl.fromTo(subtitleRef.current,
                { opacity: 0, y: 20 },
                { opacity: 0.5, y: 0, duration: 0.5, ease: "power2.out" },
                "-=0.2"
            );

            const nonTargetWords = textRef.current?.querySelectorAll(".word:not(.target-black):not(.target-hole)");
            if (nonTargetWords) {
                tl.to([nonTargetWords, subtitleRef.current, gridRef.current], {
                    opacity: 0,
                    duration: 0.5,
                    ease: "power2.inOut"
                }, "+=0.2");
            }

            const targetBlack = textRef.current?.querySelector(".target-black");
            const targetHole = textRef.current?.querySelector(".target-hole");

            if (targetBlack && targetHole) {
                tl.to(targetBlack, {
                    scale: 3,
                    x: "-25vw",
                    y: "-25vh",
                    color: "#2C1810",
                    duration: 1,
                    ease: "power3.inOut"
                }, "morph");

                tl.to(targetHole, {
                    scale: 3,
                    x: "25vw",
                    y: "25vh",
                    color: "#2C1810",
                    duration: 1,
                    ease: "power3.inOut"
                }, "morph");

                tl.to(portalRef.current, {
                    backgroundColor: "var(--sand)",
                    duration: 1,
                    ease: "power2.inOut"
                }, "morph");
            }

            tl.fromTo(dotRef.current,
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.2)" }
            );

            const problems = problemsRef.current?.children;

            if (problems) {
                Array.from(problems).forEach((problem, i) => {
                    const isLeft = i % 2 === 0;
                    const xOffset = isLeft ? "-20vw" : "20vw";

                    const isCircle = i % 2 !== 0;
                    const borderRadius = isCircle ? "50%" : "20%";
                    const rotation = isCircle ? 0 : 45;
                    const scale = isCircle ? 1.5 : 1.2;

                    tl.to(dotRef.current, {
                        borderRadius: borderRadius,
                        scale: scale,
                        rotation: rotation,
                        backgroundColor: "#2C1810",
                        duration: 0.8,
                        ease: "power2.inOut"
                    });

                    tl.to(problem, {
                        opacity: 1,
                        x: xOffset,
                        duration: 0.8,
                        ease: "power2.out"
                    }, "<");

                    tl.to({}, { duration: 1 });

                    tl.to(problem, {
                        opacity: 0,
                        y: -10,
                        duration: 0.5,
                        ease: "power1.in"
                    });
                });
            }

            if (targetBlack && targetHole) {
                tl.to([targetBlack, targetHole], {
                    x: 0,
                    y: 0,
                    scale: 0,
                    opacity: 0,
                    duration: 1.2,
                    ease: "power4.in"
                });
            }

            tl.to(dotRef.current, {
                borderRadius: "50%",
                scale: 1,
                rotation: 0,
                duration: 0.8,
                ease: "power2.inOut"
            }, "<");

            const isMobile = window.innerWidth < 768;
            tl.to(dotRef.current, {
                y: "50vh",
                x: isMobile ? `-${window.innerWidth / 2 - 25}px` : "0",
                width: "2px",
                borderRadius: "0%",
                height: "150px",
                backgroundColor: "#2C1810",
                duration: 0.8,
                ease: "power2.in"
            });

            tl.to([portalRef.current, gridRef.current], {
                autoAlpha: 0,
                duration: 0.5,
                ease: "none"
            }, "-=0.2");



        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen z-50 -mt-[100vh]">
            <div
                ref={portalRef}
                className="absolute inset-0 bg-coffee-dark flex flex-col items-center justify-center pt-24 md:pt-0 overflow-hidden"
                style={{ clipPath: "inset(100% 40% 0% 40%)" }}
            >
                <div ref={textRef} className="text-center max-w-5xl px-4 relative z-10">
                    <p className="text-4xl md:text-6xl lg:text-7xl leading-[0.9] text-sand font-bebas!">
                        {splitManifesto(MANIFESTO_WORDS)}
                    </p>
                    <div className="mt-8">
                        <p
                            ref={subtitleRef}
                            className="text-xs md:text-base text-sand opacity-0 max-w-md mx-auto leading-relaxed tracking-wide"
                            style={{ fontFamily: "var(--font-general)" }}
                        >
                            {PORTAL_SUBTITLE}
                        </p>
                    </div>
                </div>

                <div
                    ref={dotRef}
                    className="absolute w-8 h-8 bg-coffee-dark z-20 opacity-0"
                    style={{
                        left: "50%",
                        top: "50%",
                        transform: "translate(-50%, -50%)",
                        borderRadius: "50%"
                    }}
                ></div>

                <div
                    ref={problemsRef}
                    className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
                >
                    {PROBLEMS.map((problem, i) => (
                        <div
                            key={i}
                            className="absolute text-left opacity-0 w-[30vw] flex flex-col items-start"
                            style={{
                                transform: "translate(0, 0)"
                            }}
                        >
                            <h3 className={`text-3xl md:text-5xl text-coffee leading-none font-bebas`}>
                                {problem.title}
                            </h3>
                            <p className="text-coffee opacity-80 mt-2 text-base md:text-lg leading-tight">
                                {problem.desc}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default FocusPortal;
