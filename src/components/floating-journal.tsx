"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FloatingJournal = () => {
    const journalWrapRef = useRef(null);
    const journalBookRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.set(journalWrapRef.current, {
            xPercent: 120,
            yPercent: -10,
        });

        gsap.set(journalBookRef.current, {
            rotationY: -25,
            rotationX: 10,
            rotationZ: 0
        });

        const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" }
        });

        tl.to(journalWrapRef.current, {
            scrollTrigger: {
                trigger: "#section-problem",
                start: "top bottom",
                end: "center center",
                scrub: 1,
            },
            xPercent: -120,
            yPercent: 0,
            scale: 0.9,
        })
            .to(journalBookRef.current, {
                scrollTrigger: {
                    trigger: "#section-problem",
                    start: "top bottom",
                    end: "center center",
                    scrub: 1,
                },
                rotationY: -15,
                rotationX: 5,
                rotationZ: -5,
            });

        tl.to(journalWrapRef.current, {
            scrollTrigger: {
                trigger: "#section-system",
                start: "top bottom",
                end: "top top",
                scrub: 1,
            },
            xPercent: 0,
            yPercent: 0,
            scale: 1.3,
            opacity: 0.15,
            filter: "blur(4px)"
        })
            .to(journalBookRef.current, {
                scrollTrigger: {
                    trigger: "#section-system",
                    start: "top bottom",
                    end: "top top",
                    scrub: 1,
                },
                rotationY: 0,
                rotationX: 0,
                rotationZ: 0,
            });

        tl.to(journalWrapRef.current, {
            scrollTrigger: {
                trigger: "#section-comparison",
                start: "top bottom",
                end: "center center",
                scrub: 1,
            },
            yPercent: -150,
            opacity: 0,
        });

        return () => { };
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-40 overflow-visible">
            <div
                ref={journalWrapRef}
                className="w-[30vw] md:w-[22vw] aspect-3/4 perspective-1000 transform-gpu will-change-transform"
            >
                <div
                    ref={journalBookRef}
                    className="w-full h-full relative transform-style-3d bg-(--coffee) rounded-r-xl rounded-l-sm transition-shadow duration-500 will-change-transform"
                    style={{ boxShadow: "15px 15px 40px rgba(0,0,0,0.15)" }}
                >
                    <div className="absolute inset-0 bg-(--coffee) rounded-r-xl rounded-l-sm z-20 overflow-hidden border-l-4 border-l-(--gold)/10">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leather.png')] opacity-30 mix-blend-overlay pointer-events-none" />

                        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-24 h-24 border border-(--gold)/40 rounded-full flex items-center justify-center opacity-80">
                            <div className="w-20 h-20 border border-(--sand)/10 rounded-full" />
                        </div>

                        <div className="absolute bottom-[10%] w-full text-center space-y-2">
                            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-(--sand)/60 block">Daily Ritual</span>
                            <h3 className="font-serif text-3xl md:text-5xl text-(--gold)">2026</h3>
                        </div>
                    </div>

                    <div
                        className="absolute right-0 top-[2px] bottom-[2px] w-[20px] bg-[#f5f5f0] border-l border-gray-300"
                        style={{
                            transform: "rotateY(90deg) translateZ(10px)",
                            transformOrigin: "right center"
                        }}
                    >
                        <div className="w-full h-full" style={{ backgroundImage: "repeating-linear-gradient(to bottom, #e5e5e5, #e5e5e5 1px, transparent 1px, transparent 4px)" }} />
                    </div>

                    <div
                        className="absolute inset-0 bg-(--coffee) rounded-l-md rounded-r-xl"
                        style={{
                            transform: "translateZ(-20px)"
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default FloatingJournal;
