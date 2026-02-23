"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

const PageLoader = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [count, setCount] = useState(0);

    const containerRef = useRef<HTMLDivElement>(null);
    const fullPanelRef = useRef<HTMLDivElement>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const brandRef = useRef<HTMLDivElement>(null);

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
                    gsap.to(fullPanelRef.current, {
                        yPercent: -100,
                        duration: 1.2,
                        ease: "expo.inOut",
                        onComplete: () => setIsLoading(false)
                    });
                }
            });

            // 1. Integer Counter 
            const countObj = { value: 0 };
            tl.to(countObj, {
                value: 100,
                duration: 3,
                ease: "expo.inOut",
                onUpdate: () => {
                    setCount(Math.floor(countObj.value));
                }
            }, 0);

            // 2. Progress Bar
            tl.to(progressBarRef.current, {
                width: "100%",
                duration: 3,
                ease: "expo.inOut"
            }, 0);

            // 3. Brand Text Entrance
            tl.fromTo(brandRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
                0.5
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    if (!isLoading) return null;

    return (
        <div ref={containerRef} className="fixed inset-0 z-[1000] pointer-events-none">
            <div ref={fullPanelRef} className="absolute inset-0 bg-[#1a0f0a] pointer-events-auto flex items-center justify-center">

                <div className="relative w-full h-full flex flex-col items-center justify-center px-12">

                    <div ref={brandRef} className="mb-12">
                        <span className="text-5xl md:text-8xl font-bebas tracking-[0.3em] text-[#e6dfd6]">
                            SEREIN
                        </span>
                    </div>

                    <div className="w-full max-w-md h-[1px] bg-[#e6dfd6]/10 relative">
                        <div ref={progressBarRef} className="absolute inset-y-0 left-0 bg-[#e6dfd6] w-0" />
                    </div>

                    <div className="absolute bottom-12 right-12 text-right">
                        <span className="text-8xl md:text-9xl font-bebas text-[#e6dfd6] leading-none">
                            {count.toString().padStart(2, '0')}
                        </span>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default PageLoader;
