"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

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
        <footer ref={containerRef} className="relative w-full bg-coffee-dark text-sand flex flex-col items-center justify-center h-ful flex-1 overflow-hidden pt-16 pb-10 z-50 h-[70vh]">
            <div className="flex flex-col items-center justify-center w-full grow max-w-7xl mx-auto px-4 lg:px-6 z-10 h-full">
                <h1
                    ref={titleRef}
                    style={{ color: 'var(--sand)' }}
                    className="text-7xl lg:text-[10vw] leading-[0.85] tracking-tight uppercase whitespace-nowrap opacity-0"
                >
                    JOIN THE QUIET
                </h1>

                <div
                    ref={formRef}
                    className="mt-10 w-full flex flex-col items-center opacity-0"
                >
                    <p className="font-serif text-sand/80 text-lg md:text-xl text-center text-balance max-w-sm">
                        One minimalist essay on focus every Sunday. No spam, just signal.
                    </p>

                    <form className="relative w-full max-w-md flex items-center border-b border-sand/20 pb-2 transition-colors hover:border-sand/60 focus-within:border-sand mt-10">
                        <input
                            type="email"
                            required
                            placeholder="YOUR BEST EMAIL"
                            className="bg-transparent w-full outline-none text-sand placeholder:text-sand/65 placeholder:tracking-widest tracking-wider uppercase text-sm px-2 font-bebas font-semibold h-12"
                        />
                        <button
                            type="submit"
                            aria-label="Subscribe"
                            className="h-10 w-10 flex items-center justify-center bg-sand rounded-full transition-all shrink-0 group cursor-pointer shadow-lg hover:bg-white text-coffee"
                        >
                            <ArrowRight className="size-4" />
                        </button>
                    </form>
                </div>
            </div>

            <div className="w-full flex flex-col md:flex-row items-center justify-between text-sand/90 text-xs tracking-widest uppercase font-medium max-w-7xl mx-auto px-6 z-10 pt-20 gap-4">
                <span>
                    © {new Date().getFullYear()} Serein
                </span>
                <div className="flex gap-8 mt-4 md:mt-0">
                    <a href="#" className="hover:text-sand transition-colors">
                        Manifesto
                    </a>
                    <a href="#" className="hover:text-sand transition-colors">
                        Twitter
                    </a>
                    <a href="#" className="hover:text-sand transition-colors">
                        Contact
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default ZenithFooter;
