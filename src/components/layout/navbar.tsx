"use client";

import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/constants";

const FlipLink = ({ href, label }: { href: string; label: string }) => {
    return (
        <a
            href={href}
            className="relative block overflow-hidden whitespace-nowrap group text-5xl sm:text-6xl md:text-8xl font-serif font-semibold uppercase tracking-tight leading-[0.85] text-coffee"
            style={{ lineHeight: 0.85 }}
        >
            <div className="relative transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                <span className="block">
                    {label}
                </span>
                <span className="absolute top-full left-0 block">
                    {label}
                </span>
            </div>
        </a>
    );
};

const Navbar = () => {

    const router = useRouter();

    const navRef = useRef<HTMLElement>(null);

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsMenuOpen(false);
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);

    const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

    useIsomorphicLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set(navRef.current, { yPercent: -100, autoAlpha: 0 });

            gsap.to(navRef.current, {
                yPercent: 0,
                autoAlpha: 1,
                duration: 1.2,
                delay: 2.5,
                ease: "power3.out"
            });
        }, navRef);
        return () => ctx.revert();
    }, []);

    const menuVariants = {
        initial: { y: "-100%" },
        animate: {
            y: "0%",
            transition: {
                duration: 1,
                ease: [0.76, 0, 0.24, 1] as const
            }
        },
        exit: {
            y: "-100%",
            transition: {
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1] as const
            }
        }
    };

    const linkVariants = {
        initial: { y: "120%" },
        animate: (i: number) => ({
            y: "0%",
            transition: {
                duration: 1.2,
                delay: 0.1 + (i * 0.15),
                ease: [0.76, 0, 0.24, 1] as const
            }
        }),
        exit: {
            y: "120%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const }
        }
    };

    const lineVariants = {
        closed: { width: "38px" },
        hover: { width: "16px" },
        open: { width: "38px" }
    };

    return (
        <>
            <nav
                ref={navRef}
                className="relative w-full z-100 px-4 md:px-12 py-4 h-16 flex justify-between items-center text-coffee invisible bg-transparent"
            >
                <Link href="/" className="group z-101">
                    <span className="text-xl md:text-2xl tracking-wider font-bold font-bebas">
                        SEREIN
                    </span>
                </Link>

                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    className="absolute left-1/2 -translate-x-1/2 z-101 flex flex-col items-center justify-center gap-1.5 w-12 h-12 cursor-pointer group"
                >
                    <motion.div
                        initial="closed"
                        animate={isMenuOpen ? "open" : "closed"}
                        whileHover="hover"
                        variants={lineVariants}
                        className="h-[1.5px] bg-coffee group-hover:w-8! transition-all duration-300 origin-center"
                    />

                    <motion.div
                        initial="closed"
                        animate={isMenuOpen ? { width: 0, opacity: 0 } : "closed"}
                        whileHover="hover"
                        variants={lineVariants}
                        className="h-[1.5px] bg-coffee group-hover:w-8! transition-all duration-300 origin-center"
                    />
                </button>

                <Button
                    variant="liquid"
                    onClick={() => router.push('/journal')}
                    className="z-101 h-8 px-4 text-[10px] uppercase tracking-[-0.01em] font-medium bg-sand"
                >
                    Begin Journey
                </Button>
            </nav>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        variants={menuVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="fixed inset-0 z-90 bg-sand flex flex-col items-center justify-center"
                    >
                        <nav className="flex flex-col items-center gap-12 relative z-10 pt-20">
                            {NAV_LINKS.map((item, i) => (
                                <div key={item.label} className="overflow-hidden">
                                    <motion.div
                                        custom={i}
                                        variants={linkVariants}
                                        className="relative flex items-center justify-center"
                                    >
                                        <FlipLink href={item.href} label={item.label} />
                                    </motion.div>
                                </div>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
