'use client';

import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring, useMotionValueEvent } from 'framer-motion';
import { cn } from '@/lib/utils';

// Features Data
const features = [
    {
        title: "Identity",
        description: "The most effective way to change your habits is to focus not on what you want to achieve, but on who you want to become. Your identity emerges out of your habits. Every action is a vote for the type of person you wish to become.",
    },
    {
        title: "Environment",
        description: "Environment design allows you to take back control and become the architect of your life. Be the designer of your world and not merely the consumer of it. Make the cues of good habits obvious and visible.",
    },
    {
        title: "Habit",
        description: "One of the best ways to build a new habit is to identify a current habit you already do each day and then stack your new behavior on top. This is called habit stacking. The formula is: After [CURRENT HABIT], I will [NEW HABIT].",
    },
    {
        title: "Reflect",
        description: "Reflection brings perspective. Daily review allows you to track your progress and ensure you are still on the right path. Habit tracking provides visual proof of your hard work—a subtle reminder of how far you have come.",
    }
];

// Word Component for letter-based animations
const Letter = ({ children, progress, range, totalRange }: { children: string, progress: any, range: [number, number], totalRange: [number, number] }) => {
    const opacity = useTransform(progress, range, [0.3, 1]);

    return (
        <motion.span style={{ opacity }} className="inline-block mr-1">
            {children}
        </motion.span>
    );
};

const ScrollWordReveal = ({ text, progress, range }: { text: string, progress: any, range: [number, number] }) => {
    const words = text.split(" ");
    const step = (range[1] - range[0]) / words.length;

    return (
        <p className="text-xl md:text-base font-book text-(--coffee)">
            {words.map((word, i) => {
                const start = range[0] + (i * step);
                const end = range[0] + ((i + 1) * step);
                return (
                    <Letter
                        key={i}
                        progress={progress}
                        range={[start, end]}
                        totalRange={range}
                    >
                        {word}
                    </Letter>
                );
            })}
        </p>
    );
};

const HabitFeatures = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const [activeFeature, setActiveFeature] = useState(0);

    // Update active feature based on scroll progress
    useMotionValueEvent(scrollYProgress, "change", (latest: number) => {
        const newIndex = Math.min(Math.floor(latest * features.length), features.length - 1);
        if (newIndex !== activeFeature) {
            setActiveFeature(newIndex);
            console.log(`Feature Trigger: ${features[newIndex].title}`);
        }
    });

    return (
        <section ref={containerRef} className="relative h-[400vh] bg-(--sand)" id="features-section">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col">
                {/* Top Headers */}
                <div className="flex justify-between items-start w-full px-8 py-8 md:px-16 md:py-12 z-20 absolute top-0 left-0 right-0">
                    <h3 className="text-sm uppercase tracking-widest text-(--coffee) opacity-70">
                        Methodology
                    </h3>
                    <h2 className="text-4xl md:text-5xl font-bold text-(--coffee) text-right max-w-sm leading-none">
                        BUILD BETTER<br />HABITS
                    </h2>
                </div>

                {/* Center Content Area */}
                <div className="flex-1 w-full h-full relative flex flex-col justify-center px-8 md:px-16">

                    {/* Centered Title */}
                    <div className="flex-1 flex items-center justify-center relative">
                        <AnimatePresence mode="wait">
                            <motion.h1
                                key={activeFeature}
                                className="text-6xl md:text-8xl lg:text-[9em] text-(--coffee) text-center leading-none w-full px-4"
                                initial="initial"
                                animate="animate"
                                exit="exit"
                            >
                                {features[activeFeature].title.split("").map((char, index) => (
                                    <motion.span
                                        key={index}
                                        className="inline-block font-general font-medium tracking-tighter"
                                        variants={{
                                            initial: { filter: "blur(20px)", scale: 2, opacity: 0 },
                                            animate: {
                                                filter: "blur(0px)",
                                                scale: 1,
                                                opacity: 1,
                                                transition: {
                                                    duration: 0.8,
                                                    delay: index * 0.05,
                                                    ease: [0.16, 1, 0.3, 1]
                                                }
                                            },
                                            exit: {
                                                filter: "blur(20px)",
                                                scale: 0.8,
                                                opacity: 0,
                                                transition: {
                                                    duration: 0.4,
                                                    delay: index * 0.02,
                                                    ease: "anticipate"
                                                }
                                            }
                                        }}
                                    >
                                        {char === " " ? "\u00A0" : char}
                                    </motion.span>
                                ))}
                            </motion.h1>
                        </AnimatePresence>
                    </div>

                    {/* Descriptions Grid - 4 Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-16 md:pb-24">
                        {features.map((feature, i) => (
                            <div key={i} className={cn(
                                "transition-opacity duration-500 flex flex-col justify-end h-full",
                                // Highlight active and semi-active
                                Math.abs(activeFeature - i) <= 0 ? "opacity-100" : "opacity-30"
                            )}>
                                <div className="mb-4 text-xs uppercase tracking-wider opacity-50 text-(--coffee)">0{i + 1}</div>
                                <ScrollWordReveal
                                    text={feature.description}
                                    progress={scrollYProgress}
                                    range={[i * 0.25, (i + 1) * 0.25]}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HabitFeatures;
