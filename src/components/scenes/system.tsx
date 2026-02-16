"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Brain, Layers, LineChart, ChevronRight } from "lucide-react";

const System = () => {
    const sceneRef = useRef(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const scroller = containerRef.current;
        if (!scroller) return;

        const totalScroll = scroller.scrollWidth - window.innerWidth;

        const anim = gsap.to(scroller, {
            x: -totalScroll,
            ease: "none",
            scrollTrigger: {
                trigger: sceneRef.current,
                pin: true,
                start: "top top",
                end: () => `+=${totalScroll}`,
                scrub: 1,
            },
        });

        return () => {
            anim.kill();
        };
    }, []);

    const cardsContent = [
        {
            title: "Behavioral Engineering",
            desc: "Willpower is finite. Systems are forever.",
            icon: <Brain size={48} className="text-(--gold)" />,
            feature: "Introduction"
        },
        {
            title: "Habit Stacking",
            desc: "Attach a new habit to an existing one. 'After I pour coffee, I will meditate.'",
            icon: <Layers size={48} className="text-(--coffee)" />,
            feature: "Core Principle"
        },
        {
            title: "Visual Clarity",
            desc: "Immediate feedback loops without the shame. See progress, not streaks.",
            icon: <LineChart size={48} className="text-(--sage)" />,
            feature: "Design Philosophy"
        },
        {
            title: "Identity Shift",
            desc: "Don't just change what you do. Change who you are.",
            icon: <div className="w-12 h-12 bg-(--coffee) rounded-full animate-pulse" />,
            feature: "End Goal"
        },
        {
            title: "Start Now",
            desc: "Your ritual begins today.",
            icon: <ChevronRight size={48} className="text-(--gold)" />,
            feature: "Action"
        }
    ];

    return (
        <section ref={sceneRef} className="scene h-screen bg-(--sand) flex flex-col justify-center overflow-hidden relative">

            <div className="absolute top-12 left-12 md:left-24 z-10 w-full max-w-md pointer-events-none mix-blend-multiply">
                <span className="section-badge text-(--coffee)/60">
                    The Methodology
                </span>
                <h2 className="text-[10vw] md:text-[5vw] font-serif leading-none tracking-tight text-(--coffee)">
                    Science <br /> <span className="italic opacity-80">in Motion.</span>
                </h2>
            </div>

            <div ref={containerRef} className="flex px-[10vw] space-x-[5vw] w-max h-[60vh] md:h-[70vh] items-end pb-12">
                {cardsContent.map((card, idx) => (
                    <div
                        key={idx}
                        className="relative w-[80vw] md:w-[35vw] h-full flex flex-col justify-between p-12 md:p-16 border border-(--coffee)/10 rounded-4xl bg-(--cream) hover:scale-[1.02] transition-transform duration-500 ease-out group overflow-hidden cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cardboard-flat.png')] opacity-20 pointer-events-none" />

                        <div className="relative z-10">
                            <div className="mb-12 opacity-80 group-hover:opacity-100 transition-opacity transform group-hover:-translate-y-2 duration-300">
                                {card.icon}
                            </div>
                            <span className="text-xs uppercase tracking-widest text-(--brown)/60 font-bold mb-4 block">
                                {card.feature}
                            </span>
                            <h3 className="text-[8vw] md:text-[3vw] font-serif text-(--coffee) leading-[0.9] group-hover:text-(--gold) transition-colors duration-300">
                                {card.title}
                            </h3>
                        </div>

                        <p className="relative z-10 text-lg md:text-xl font-sans text-(--coffee)/70 max-w-sm leading-relaxed group-hover:text-(--coffee) transition-colors delay-100">
                            {card.desc}
                        </p>
                    </div>
                ))}
            </div>

            <div className="absolute bottom-12 left-12 w-full flex gap-4 text-[10px] uppercase font-sans tracking-widest text-(--coffee)/30">
                <span>Scroll Right &rarr;</span>
            </div>
        </section>
    );
};

export default System;
