"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const ZenithFooter = () => {

    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const formRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom bottom",
                    scrub: 1,
                }
            });

            tl.fromTo(titleRef.current,
                { scale: 0.5, opacity: 0, y: 100 },
                { scale: 1, opacity: 1, y: 0, ease: "power2.out", duration: 1 }
            );

            tl.fromTo(formRef.current,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, ease: "power3.out", duration: 0.5 },
                "-=0.5"
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <footer ref={containerRef} className="relative w-full bg-[#2C1810] text-[#e6dfd6] flex flex-col items-center justify-end overflow-hidden pt-48 pb-16 z-50 min-h-[80vh]">

            <div className="flex flex-col items-center justify-center w-full grow max-w-7xl mx-auto px-6 z-10">
                <h1
                    ref={titleRef}
                    style={{ color: '#e6dfd6' }}
                    className={cn("text-[15vw] leading-[0.85] tracking-tight uppercase whitespace-nowrap opacity-0", bebas.className)}
                >
                    JOIN THE QUIET
                </h1>

                <div
                    ref={formRef}
                    className="mt-16 sm:mt-24 w-full flex flex-col items-center opacity-0"
                >
                    <p className="font-serif text-[#e6dfd6]/80 text-lg md:text-xl mb-6 text-center max-w-sm">
                        One minimalist essay on focus every Sunday. No spam, just signal.
                    </p>

                    <form className="relative w-full max-w-md flex items-center border-b border-[#e6dfd6]/20 pb-2 transition-colors hover:border-[#e6dfd6]/60 focus-within:border-[#e6dfd6]">
                        <input
                            type="email"
                            required
                            placeholder="YOUR BEST EMAIL"
                            className="bg-transparent w-full outline-none text-[#e6dfd6] placeholder:text-[#e6dfd6]/40 placeholder:tracking-widest tracking-wider uppercase text-sm px-2 font-bebas font-semibold h-12"
                        />
                        <button
                            type="submit"
                            className="h-10 w-10 flex items-center justify-center bg-[#e6dfd6] rounded-full transition-all shrink-0 group cursor-pointer shadow-lg hover:bg-white text-[#2C1810]"
                        >
                            <ArrowRight className="size-4" />
                        </button>
                    </form>
                </div>
            </div>

            <div className="w-full flex flex-col md:flex-row items-center justify-between text-[#e6dfd6]/40 text-xs tracking-widest uppercase font-semibold mt-24 max-w-7xl mx-auto px-6 z-10 pt-8">
                <span>
                    © {new Date().getFullYear()} Serein
                </span>
                <div className="flex gap-8 mt-4 md:mt-0">
                    <a href="#" className="hover:text-[#e6dfd6] transition-colors">
                        Manifesto
                    </a>
                    <a href="#" className="hover:text-[#e6dfd6] transition-colors">
                        Twitter
                    </a>
                    <a href="#" className="hover:text-[#e6dfd6] transition-colors">
                        Contact
                    </a>
                </div>
            </div>

        </footer>
    );
};

export default ZenithFooter;
