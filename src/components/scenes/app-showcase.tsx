"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";
import { Fingerprint, LayoutGrid, Blocks, Activity } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const features = [
    { title: "Identity Based", desc: "Track who you're becoming, not just what you do. Shift metrics from output to outcome.", icon: Fingerprint },
    { title: "Environment", desc: "Design your space. Make the right choice easy with tools to optimize your surroundings.", icon: LayoutGrid },
    { title: "Habit Stacking", desc: "Chain habits together. Build unbreakable momentum without relying on willpower.", icon: Blocks },
    { title: "Reflection", desc: "Review your data. Iterate your system. Continuous improvement, visualized.", icon: Activity },
];

const AppShowcase = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const stickyRef = useRef<HTMLDivElement>(null);
    const phoneRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: stickyRef.current,
                    start: "top top",
                    end: "+=300%",
                    pin: true,
                    scrub: 1,
                }
            });

            // Draw line connecting from previous section
            gsap.fromTo(lineRef.current,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    transformOrigin: "top center",
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top bottom",
                        end: "bottom center",
                        scrub: true,
                    }
                }
            );

            const cards = cardsRef.current?.querySelectorAll(".feature-card");
            if (cards) {
                const sequence = [0, 1, 2, 3];
                sequence.forEach((index, i) => {
                    const card = cards[index];
                    const isLeft = index === 0 || index === 2;
                    tl.fromTo(card,
                        { opacity: 0, x: isLeft ? -0 : 40 },
                        { opacity: 1, x: 0, duration: 1, ease: "power2.out" },
                        i === 0 ? "0" : ">-=0.4"
                    );
                    tl.to({}, { duration: 0.2 });
                });
            }

            tl.to({}, { duration: 0.5 });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative bg-(--sand) pt-0 pb-0 z-60 overflow-hidden">
            {/* The continuing line */}
            <div className="absolute top-0 bottom-[40%] left-[24px] md:left-1/2 md:-translate-x-1/2 w-px border-l border-dashed border-(--brown)/40 pointer-events-none z-0"></div>

            <div
                className="absolute top-0 bottom-[40%] left-[24px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-(--coffee) pointer-events-none z-0"
                ref={lineRef}
            />

            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center mt-24">
                <div className="bg-(--sand) inline-block px-4 py-8 md:px-12">
                    <h2 className={cn(
                        "text-coffee text-4xl md:text-7xl tracking-tight leading-[0.9]",
                        bebas.className,
                    )}>
                        YOUR SYSTEM, ANYWHERE
                    </h2>
                    <p className="text-brown font-serif max-w-lg mx-auto text-sm md:text-lg leading-relaxed mt-4">
                        A guided methodology designed to regulate your focus, deepen clarity, and bring structure to your daily life
                    </p>
                    <div className="mt-8">
                        <Button
                            size="lg"
                            variant="default"
                            className="text-sm lg:px-8 lg:h-12"
                        >
                            Download App
                        </Button>
                    </div>
                </div>
            </div>

            <div ref={stickyRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                <div className="relative w-full max-w-7xl px-4 flex items-center justify-center h-full">

                    <div ref={cardsRef} className="absolute inset-0 z-20 pointer-events-none">
                        <div className="absolute top-[18%] left-0 right-0 flex justify-center gap-100 md:gap-150 lg:gap-175">
                            {features.slice(0, 2).map((feature, idx) => (
                                <div
                                    key={idx}
                                    className={cn("feature-card opacity-0 w-[280px] lg:w-[320px] min-h-[220px] bg-white p-4 lg:p-6 rounded-xl lg:rounded-2xl text-left flex flex-col")}
                                >
                                    <div className="size-12 bg-coffee rounded-xl flex items-center justify-center shrink-0">
                                        <feature.icon className="text-sand size-6" />
                                    </div>
                                    <h3 className={cn("text-2xl text-coffee mt-6", bebas.className)}>
                                        {feature.title}
                                    </h3>
                                    <p className="text-[#2C1810]/60 text-xs md:text-sm font-sans leading-relaxed mt-2 grow">
                                        {feature.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="absolute bottom-[20%] left-0 right-0 flex justify-center gap-100 md:gap-150 lg:gap-175">
                            {features.slice(2, 4).map((feature, idx) => (
                                <div
                                    key={idx + 2}
                                    className={cn("feature-card opacity-0 w-[280px] lg:w-[320px] min-h-[220px] bg-white p-4 lg:p-6 rounded-xl lg:rounded-2xl text-left flex flex-col")}
                                >
                                    <div className="size-12 bg-coffee rounded-xl flex items-center justify-center shrink-0">
                                        <feature.icon className="text-sand size-6" />
                                    </div>
                                    <h3 className={cn("text-2xl text-coffee mt-6", bebas.className)}>
                                        {feature.title}
                                    </h3>
                                    <p className="text-[#2C1810]/60 text-xs md:text-sm font-sans leading-relaxed mt-2 grow">
                                        {feature.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div ref={phoneRef} className="relative z-10 w-70 h-140 md:w-[320px] md:h-160 flex items-center justify-center pointer-events-none">
                        <Image
                            src="/images/mockup.png"
                            alt="Serein App"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AppShowcase;
