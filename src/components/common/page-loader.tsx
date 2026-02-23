"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

const PageLoader = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const brandRef = useRef<HTMLDivElement>(null);

    const [count, setCount] = useState<number>(0);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [mounted, setMounted] = useState<boolean>(false);

    useEffect(() => {
        setMounted(true);
        const hasLoaded = sessionStorage.getItem("serein-loaded");
        if (hasLoaded) {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!mounted || !isLoading) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    sessionStorage.setItem("serein-loaded", "true");
                    gsap.to(containerRef.current, {
                        yPercent: -100,
                        duration: 0.8,
                        ease: "power4.inOut",
                        onComplete: () => setIsLoading(false)
                    });
                }
            });

            const countObj = { value: 0 };
            tl.to(countObj, {
                value: 100,
                duration: 2.5,
                ease: "expo.inOut",
                onUpdate: () => setCount(Math.floor(countObj.value))
            }, 0);

            tl.to(progressBarRef.current, {
                width: "100%",
                duration: 2.5,
                ease: "expo.inOut"
            }, 0);

            tl.fromTo(brandRef.current,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
                0.3
            );

        }, containerRef);

        return () => ctx.revert();
    }, [mounted, isLoading]);

    if (!mounted || !isLoading) return null;

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-1000 bg-coffee-dark pointer-events-none flex items-center justify-center"
        >
            <div className="w-full max-w-sm flex flex-col items-center">

                <div ref={brandRef} className="mb-6">
                    <span className="text-4xl md:text-6xl font-bebas tracking-[0.2em] text-sand">
                        SEREIN
                    </span>
                </div>

                <div className="w-full h-px bg-sand/10 relative overflow-hidden">
                    <div ref={progressBarRef} className="absolute inset-y-0 left-0 bg-sand w-0" />
                </div>

                <div className="mt-4 w-full flex justify-center">
                    <span className="text-4xl font-bebas text-sand">
                        {count.toString().padStart(2, '0')}
                    </span>
                </div>

            </div>
        </div>
    );
};

export default PageLoader;
