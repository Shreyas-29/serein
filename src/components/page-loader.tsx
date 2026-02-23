"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

const PageLoader = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [count, setCount] = useState(0);

    const containerRef = useRef<HTMLDivElement>(null);
    const splitLeftRef = useRef<HTMLDivElement>(null);
    const splitRightRef = useRef<HTMLDivElement>(null);
    const brandContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const hasLoaded = sessionStorage.getItem("serein-loaded");
        if (hasLoaded) {
            setIsLoading(false);
            return;
        }

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    sessionStorage.setItem("serein-loaded", "true");
                    const exitTl = gsap.timeline({
                        onComplete: () => setIsLoading(false)
                    });

                    exitTl.to(brandContainerRef.current, { opacity: 0, scale: 1.1, filter: "blur(10px)", duration: 0.6, ease: "power2.in" });
                    exitTl.to(splitLeftRef.current, { xPercent: -100, duration: 1.2, ease: "expo.inOut" }, "-=0.2");
                    exitTl.to(splitRightRef.current, { xPercent: 100, duration: 1.2, ease: "expo.inOut" }, "<");
                }
            });

            // 1. Integer Counter (Bottom Right)
            const countObj = { value: 0 };
            tl.to(countObj, {
                value: 100,
                duration: 3.5,
                ease: "expo.inOut",
                onUpdate: () => {
                    setCount(Math.floor(countObj.value));
                }
            }, 0);

            // 2. The Reveal (Unblur + Soft Rise)
            tl.fromTo(".brand-letter",
                { opacity: 0, y: 30, filter: "blur(20px)" },
                {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    stagger: 0.1,
                    duration: 1.5,
                    ease: "power2.out"
                },
                0.5
            );

            // Subtle breathing effect for letters
            gsap.to(".brand-letter", {
                y: -5,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: {
                    amount: 1,
                    from: "center"
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    if (!isLoading) return null;

    const brandName = "SEREIN";

    return (
        <div ref={containerRef} className="fixed inset-0 z-[1000] flex pointer-events-none">
            <div ref={splitLeftRef} className="absolute inset-y-0 left-0 w-1/2 bg-[#1a0f0a] z-10 pointer-events-auto" />
            <div ref={splitRightRef} className="absolute inset-y-0 right-0 w-1/2 bg-[#1a0f0a] z-10 pointer-events-auto" />

            <div ref={brandContainerRef} className="relative z-20 w-full h-full flex flex-col items-center justify-center">
                <div className="flex gap-2">
                    {brandName.split("").map((letter, i) => (
                        <span
                            key={i}
                            className="brand-letter text-7xl md:text-9xl font-bebas text-[#e6dfd6] tracking-widest inline-block"
                        >
                            {letter}
                        </span>
                    ))}
                </div>

                <div className="mt-8 flex flex-col items-center">
                    <span className="text-[10px] uppercase tracking-[0.6em] text-[#e6dfd6]/30 font-bold">
                        Unfolding Rituals
                    </span>
                </div>
            </div>

            {/* Bottom Right Counter - Clean Integer */}
            <div className="absolute bottom-12 right-12 z-20 text-right pointer-events-none">
                <div className="overflow-hidden">
                    <span className="text-8xl md:text-9xl font-bebas text-[#e6dfd6] leading-[0.8]">
                        {count.toString().padStart(2, '0')}
                    </span>
                </div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-[#e6dfd6]/20 mt-4 font-bold">
                    Percent Synchronized
                </p>
            </div>
        </div>
    );
};

export default PageLoader;
