"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const Manifesto = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const textElement = textRef.current;
        if (!textElement) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(textElement,
                {
                    backgroundPositionX: "100%"
                },
                {
                    backgroundPositionX: "0%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 80%",
                        end: "center center",
                        scrub: 1,
                    }
                }
            );

            gsap.fromTo(containerRef.current,
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top bottom",
                        end: "top center",
                        scrub: 1
                    }
                }
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full min-h-[50vh] flex items-center justify-center py-24 z-10">
            <div className="w-full max-w-5xl px-4 text-center ">
                <p
                    ref={textRef}
                    className={`
                        text-4xl md:text-6xl lg:text-7xl leading-[0.9] text-(--coffee) 
                        ${bebas.className} 
                        bg-clip-text text-transparent bg-linear-to-r from-(--coffee) via-(--coffee) to-(--sand)
                        bg-size-[200%_100%]
                    `}
                    style={{ backgroundPositionX: "100%" }}
                >
                    YOUR MIND IS A GALAXY. <br />
                    DON'T LET IT BE A BLACK HOLE.
                </p>
                <div className="mt-8 flex justify-center gap-10">
                    <p className="font-sans text-xs md:text-base font-book text-(--brown) max-w-md leading-relaxed">
                        We built Serein to be the quiet space between your thoughts.
                        No notifications. No infinite scroll. Just you and the clarity you deserve.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Manifesto;
