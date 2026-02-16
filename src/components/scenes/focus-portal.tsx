"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";
import { Brain, Layers, LineChart, ChevronRight } from "lucide-react";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

// --- Helper Functions ---
const splitManifesto = (text: string) => {
    return text.split(/\s+/).map((word, i) => {
        let className = "word inline-block mr-[0.3em] relative opacity-0 translate-y-10";
        if (word === "BLACK") className += " target-black";
        if (word === "HOLE.") className += " target-hole";
        return (
            <span key={i} className={className} data-word={word}>
                {word}
            </span>
        );
    });
};

const FocusPortal = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const portalRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const problemsRef = useRef<HTMLDivElement>(null);
    const dotRef = useRef<HTMLDivElement>(null);

    // System / Phone Refs
    const phoneSectionRef = useRef<HTMLDivElement>(null);
    const phoneWrapperRef = useRef<HTMLDivElement>(null);
    const introTextRef = useRef<HTMLDivElement>(null);
    const featureContainerRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<HTMLDivElement>(null);
    const timelinePathRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=2500%", // Longer scroll for new sections
                    pin: true,
                    scrub: 1,
                }
            });

            // --- 1. Portal Opening ---
            tl.fromTo(portalRef.current,
                { clipPath: "inset(100% 40% 0% 40%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power2.inOut" }
            );

            // --- 2. Text Reveal ---
            const allWords = textRef.current?.querySelectorAll(".word");
            if (allWords) {
                tl.fromTo(allWords,
                    { opacity: 0, y: 40 },
                    { opacity: 1, y: 0, stagger: 0.03, duration: 0.8, ease: "power2.out" },
                    "<0.2"
                );
            }
            tl.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 0.5, y: 0, duration: 0.6 }, "-=0.4");

            // --- 3. Consolidate to Chaos (Black Hole) ---
            const nonTargetWords = textRef.current?.querySelectorAll(".word:not(.target-black):not(.target-hole)");
            tl.to([nonTargetWords, subtitleRef.current, gridRef.current], {
                opacity: 0, duration: 0.5
            }, "+=0.2");

            const targetBlack = textRef.current?.querySelector(".target-black");
            const targetHole = textRef.current?.querySelector(".target-hole");

            if (targetBlack && targetHole) {
                tl.to(targetBlack, { scale: 4, x: "-30vw", y: "-30vh", color: "#2C1810", duration: 1.2, ease: "power2.inOut" }, "morph");
                tl.to(targetHole, { scale: 4, x: "30vw", y: "30vh", color: "#2C1810", duration: 1.2, ease: "power2.inOut" }, "morph");
                tl.to(portalRef.current, { backgroundColor: "#e6dfd6", duration: 1.2 }, "morph");
            }

            // --- 4. Dot Appears ---
            tl.fromTo(dotRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.2)" });

            // --- 5. Problems Sequence ---
            const problems = problemsRef.current?.children;
            if (problems && problems.length > 0) {
                Array.from(problems).forEach((problem, i) => {
                    const isLeft = i % 2 === 0;
                    const xOffset = isLeft ? "-22vw" : "22vw";
                    const isCircle = i % 2 !== 0;

                    tl.to(dotRef.current, {
                        borderRadius: isCircle ? "50%" : "15%",
                        scale: isCircle ? 1.6 : 1.3,
                        rotation: isCircle ? 0 : 45,
                        duration: 0.6,
                        ease: "power2.inOut"
                    });

                    tl.to(problem, { opacity: 1, x: xOffset, duration: 0.6, ease: "power2.out" }, "<");
                    tl.to({}, { duration: 0.4 }); // Short read hold
                    tl.to(problem, { opacity: 0, y: -20, duration: 0.4, ease: "power1.in" });
                });
            }

            // Clear Chaos Words
            if (targetBlack && targetHole) {
                tl.to([targetBlack, targetHole], { opacity: 0, scale: 0, duration: 0.8 });
            }

            // --- 6. Intro Text Reveal (Before Phone) ---
            tl.to(introTextRef.current, { opacity: 1, y: 0, duration: 0.8 });

            // --- 7. Morph Dot to Phone Placeholder ---
            // Reset Dot first
            tl.to(dotRef.current, { borderRadius: "50%", scale: 1, rotation: 0, width: "10px", height: "10px", duration: 0.5 });

            // Expand Dot to Phonesize
            // We'll target the size of the phone wrapper roughly
            const phoneWidth = window.innerWidth < 768 ? 300 : 350;
            const phoneHeight = window.innerWidth < 768 ? 600 : 700;

            tl.to(dotRef.current, {
                width: phoneWidth,
                height: phoneHeight,
                borderRadius: "40px",
                backgroundColor: "#000", // Black like phone body
                duration: 1.2,
                ease: "power3.inOut"
            });

            // Reveal Real Phone & Hide Dot
            tl.to(phoneSectionRef.current, { opacity: 1, duration: 0.1 }); // Show container
            tl.to(phoneWrapperRef.current, { opacity: 1, scale: 1, duration: 0.5 }, "<"); // Fade in phone image
            tl.to(dotRef.current, { opacity: 0, duration: 0.1 }, "<");


            // --- 8. Feature Cards Sequence ---
            const features = featureContainerRef.current?.children;
            if (features) {
                Array.from(features).forEach((feature, i) => {
                    // Feature fades in
                    tl.fromTo(feature,
                        { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
                        { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" },
                        "+=0.2"
                    );

                    // Hold reading time
                    tl.to({}, { duration: 0.8 });
                });
            }

            // --- 9. Transition to Timeline ---
            // Fade out everything Phone related
            tl.to([phoneSectionRef.current, featureContainerRef.current], {
                opacity: 0,
                y: -50,
                duration: 0.8,
                pointerEvents: "none"
            });

            // Reveal Timeline
            tl.fromTo(timelineRef.current,
                { opacity: 0, y: 100 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
            );

            // Draw Line
            if (timelinePathRef.current) {
                tl.fromTo(timelinePathRef.current,
                    { width: "0%" },
                    { width: "100%", duration: 2.5, ease: "none" }
                );
            }

            // Points stagger in (handled by css transitions on children if we wanted, or we can just let them be visible on line draw)
            // Let's rely on the line passing them or add a small scale punch
            const points = timelineRef.current?.querySelectorAll(".timeline-point");
            if (points) {
                tl.fromTo(points,
                    { scale: 0, opacity: 0 },
                    { scale: 1, opacity: 1, stagger: 0.6, duration: 0.4, ease: "back.out(1.5)" },
                    "<" // Start with line draw
                );
            }

            // Hold at end
            tl.to({}, { duration: 1 });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    const featuresList = [
        { title: "Identity", desc: "Track who you're becoming, not just what you do. Shift metrics from output to outcome.", icon: Brain },
        { title: "Environment", desc: "Design your space. Make the right choice easy with tools to optimize your surroundings.", icon: Layers },
        { title: "Stacking", desc: "Chain habits together. Build unbreakable momentum without relying on willpower.", icon: LineChart },
        { title: "Reflection", desc: "Review your data. Iterate your system. Continuous improvement, visualized.", icon: ChevronRight },
    ];

    return (
        <section ref={containerRef} className="relative z-50 bg-(--sand) overflow-hidden min-h-screen font-sans">

            {/* 1. Portal Opening & Text (Standard) */}
            <div
                ref={portalRef}
                className="absolute inset-0 bg-(--coffee) flex flex-col items-center justify-center pt-24 md:pt-0 overflow-hidden z-20"
                style={{ clipPath: "inset(100% 40% 0% 40%)" }}
            >
                {/* Background Grid */}
                <div ref={gridRef} className="absolute inset-0 w-full h-full flex justify-center pointer-events-none">
                    {[10, 30, 50, 70, 90].map((pos) => (
                        <div key={pos} className="absolute -translate-x-1/2 h-full flex gap-3 justify-center opacity-10" style={{ left: `${pos}%` }}>
                            <div className="w-px h-full bg-(--sand)"></div>
                            <div className="w-px h-full bg-(--sand)"></div>
                        </div>
                    ))}
                </div>

                {/* Manifesto Text */}
                <div ref={textRef} className="text-center max-w-5xl px-4 relative z-10">
                    <p className={`text-4xl md:text-6xl lg:text-7xl leading-[0.9] text-(--sand) ${bebas.className}`}>
                        {splitManifesto("YOUR MIND IS A GALAXY. DON'T LET IT BE A BLACK HOLE.")}
                    </p>
                    <div className="mt-8">
                        <p ref={subtitleRef} className="text-xs md:text-base text-(--sand) opacity-0 max-w-md mx-auto leading-relaxed tracking-wide font-sans">
                            We built Serein to be the quiet space between your thoughts.
                        </p>
                    </div>
                </div>

                {/* Problems Sequence Container */}
                <div ref={problemsRef} className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                    {[
                        { title: "The Willpower Trap", desc: "Why resisting is harder than designing." },
                        { title: "Environment Blindness", desc: "Your space shapes your mind." },
                        { title: "The Punishment Model", desc: "Growth shouldn't feel like penance." },
                        { title: "Copy-Paste Design", desc: "Your brain is unique. Your system isn't." }
                    ].map((problem, i) => (
                        <div key={i} className="absolute text-left opacity-0 w-[80vw] md:w-[35vw] flex flex-col items-start">
                            <h3 className={`text-3xl md:text-5xl text-[#2C1810] leading-none ${bebas.className}`}>
                                {problem.title}
                            </h3>
                            <p className="text-[#2C1810] opacity-80 mt-2 text-base md:text-xl font-sans leading-tight">
                                {problem.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Morphing Dot (The "Seed") */}
                <div
                    ref={dotRef}
                    className="absolute w-10 h-10 bg-[#2C1810] z-30 opacity-0 shadow-2xl"
                    style={{
                        left: "50%",
                        top: "50%",
                        transform: "translate(-50%, -50%)",
                        borderRadius: "50%"
                    }}
                ></div>
            </div>

            {/* 2. Main App Showcase Section (Phone + Features) */}
            <div ref={phoneSectionRef} className="absolute inset-0 z-40 opacity-0 pointer-events-none flex flex-col items-center justify-center">

                {/* Intro Headers */}
                <div ref={introTextRef} className="absolute top-[8vh] md:top-[12vh] text-center w-full px-4 mb-10 opacity-0 transform translate-y-10">
                    <h2 className={`text-[#2C1810] text-5xl md:text-7xl ${bebas.className} mb-4`}>
                        YOUR SYSTEM, ANYWHERE.
                    </h2>
                    <p className="text-[#2C1810]/70 font-serif max-w-md mx-auto text-lg mb-6">
                        A guided methodology designed to regulate your focus, deepen clarity, and bring structure to your daily life.
                    </p>
                    <button className="bg-[#2C1810] text-[#F9F7F2] px-8 py-3 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-[#D4AF37] transition-colors duration-300 pointer-events-auto shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                        Download App
                    </button>
                </div>

                {/* The Phone Mockup Image */}
                <div className="relative mt-24 md:mt-32">
                    <div
                        ref={phoneWrapperRef}
                        className="relative w-[300px] h-[600px] md:w-[350px] md:h-[700px] rounded-[40px] shadow-2xl overflow-hidden bg-black opacity-0 scale-95"
                    >
                        {/* Placeholder for now - User will replace with Image */}
                        <div className="absolute inset-0 bg-neutral-900 flex flex-col items-center justify-center border-4 border-[#1a1a1a]">
                            {/* Status Bar */}
                            <div className="w-full h-12 flex justify-between px-6 items-center absolute top-0 z-10">
                                <div className="text-white text-xs font-bold">9:41</div>
                                <div className="flex gap-1">
                                    <div className="w-4 h-4 rounded-full border border-white/20"></div>
                                    <div className="w-4 h-4 bg-white rounded-full"></div>
                                </div>
                            </div>

                            <span className="text-white/30 font-mono text-center px-8 text-sm">
                                [PLACEHOLDER]<br /><br />
                                Replace this div or image tag with your Figma Export.<br />
                                Ensure transparent background if needed.
                            </span>

                            {/* Mock Gradient UI */}
                            <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-[#2C1810]/80 to-transparent pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. Features Overlay (Left/Right Layout) */}
            <div
                ref={featureContainerRef}
                className="absolute inset-0 pointer-events-none z-40 flex flex-col justify-center px-4 md:px-12 items-center"
            >
                {/* We use a max-width container to align features relative to the phone */}
                <div className="w-full max-w-[1200px] h-[600px] md:h-[700px] relative mt-24 md:mt-32">

                    {/* Feature 1: Top Left */}
                    <div className="absolute left-0 lg:left-0 top-[10%] max-w-xs opacity-0">
                        <div className="bg-[#F9F7F2]/90 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-[#2C1810]/5 hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 bg-[#2C1810]/5 rounded-full flex items-center justify-center mb-4">
                                <Brain className="text-[#2C1810] w-5 h-5" />
                            </div>
                            <h3 className={`text-2xl text-[#2C1810] ${bebas.className} mb-2`}>{featuresList[0].title}</h3>
                            <p className="text-[#2C1810]/70 font-serif text-sm leading-relaxed">
                                {featuresList[0].desc}
                            </p>
                        </div>
                    </div>

                    {/* Feature 2: Top Right */}
                    <div className="absolute right-0 lg:right-0 top-[25%] max-w-xs opacity-0">
                        <div className="bg-[#F9F7F2]/90 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-[#2C1810]/5 hover:shadow-md transition-shadow text-right flex flex-col items-end">
                            <div className="w-10 h-10 bg-[#2C1810]/5 rounded-full flex items-center justify-center mb-4">
                                <Layers className="text-[#2C1810] w-5 h-5" />
                            </div>
                            <h3 className={`text-2xl text-[#2C1810] ${bebas.className} mb-2`}>{featuresList[1].title}</h3>
                            <p className="text-[#2C1810]/70 font-serif text-sm leading-relaxed">
                                {featuresList[1].desc}
                            </p>
                        </div>
                    </div>

                    {/* Feature 3: Bottom Left */}
                    <div className="absolute left-0 lg:left-0 bottom-[15%] max-w-xs opacity-0">
                        <div className="bg-[#F9F7F2]/90 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-[#2C1810]/5 hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 bg-[#2C1810]/5 rounded-full flex items-center justify-center mb-4">
                                <LineChart className="text-[#2C1810] w-5 h-5" />
                            </div>
                            <h3 className={`text-2xl text-[#2C1810] ${bebas.className} mb-2`}>{featuresList[2].title}</h3>
                            <p className="text-[#2C1810]/70 font-serif text-sm leading-relaxed">
                                {featuresList[2].desc}
                            </p>
                        </div>
                    </div>

                    {/* Feature 4: Bottom Right */}
                    <div className="absolute right-0 lg:right-0 bottom-[5%] max-w-xs opacity-0">
                        <div className="bg-[#F9F7F2]/90 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-[#2C1810]/5 hover:shadow-md transition-shadow text-right flex flex-col items-end">
                            <div className="w-10 h-10 bg-[#2C1810]/5 rounded-full flex items-center justify-center mb-4">
                                <ChevronRight className="text-[#2C1810] w-5 h-5" />
                            </div>
                            <h3 className={`text-2xl text-[#2C1810] ${bebas.className} mb-2`}>{featuresList[3].title}</h3>
                            <p className="text-[#2C1810]/70 font-serif text-sm leading-relaxed">
                                {featuresList[3].desc}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Timeline Section */}
            <div ref={timelineRef} className="absolute inset-0 pointer-events-none opacity-0 z-30 flex flex-col items-center justify-center pb-24 scale-95 origin-bottom">

                <h3 className={`text-center text-[#2C1810] text-3xl md:text-5xl ${bebas.className} mb-16 opacity-80 uppercase`}>
                    The Journey to Clarity
                </h3>

                <div className="w-full max-w-5xl px-8 md:px-20 relative">
                    {/* Base Line */}
                    <div className="w-full h-1 bg-[#2C1810]/10 rounded-full" />

                    {/* Progress Line */}
                    <div
                        ref={timelinePathRef}
                        className="absolute left-8 md:left-20 top-0 h-1 bg-[#2C1810] rounded-full shadow-[0_0_15px_rgba(44,24,16,0.3)]"
                        style={{ width: "0%" }}
                    />

                    {/* Points Container - Absolute to overlay lines */}
                    <div className="absolute inset-0 px-8 md:px-20 flex justify-between items-center -top-1.5">
                        {[
                            { label: "Day 1", sub: "The Spark" },
                            { label: "Day 7", sub: "Momentum" },
                            { label: "Day 30", sub: "Identity" },
                            { label: "Forever", sub: "Mastery" }
                        ].map((point, i) => (
                            <div key={i} className="timeline-point flex flex-col items-center relative group cursor-default">
                                {/* Dot */}
                                <div className="w-4 h-4 bg-[#F9F7F2] border-[3px] border-[#2C1810] rounded-full z-10 group-hover:scale-150 group-hover:border-[#D4AF37] transition-all duration-300 shadow-sm" />

                                {/* Label Top */}
                                <span className="absolute -top-12 text-sm font-bold tracking-widest text-[#2C1810] whitespace-nowrap opacity-100 group-hover:-translate-y-1 transition-transform">
                                    {point.label}
                                </span>

                                {/* Sub Label Bottom */}
                                <span className="absolute -bottom-10 text-xs font-serif italic text-[#2C1810]/60 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity delay-75">
                                    {point.sub}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
};

export default FocusPortal;
