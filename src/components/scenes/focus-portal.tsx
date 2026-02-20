// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { Bebas_Neue } from "next/font/google";

// const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

// const splitManifesto = (text: string) => {
//     return text.split(/\s+/).map((word, i) => {
//         let className = "word inline-block mr-[0.3em] relative opacity-0 translate-y-10";
//         if (word === "BLACK") className += " target-black";
//         if (word === "HOLE.") className += " target-hole";
//         return (
//             <span key={i} className={className} data-word={word}>
//                 {word}
//             </span>
//         );
//     });
// };

// const FocusPortal = () => {

//     const containerRef = useRef<HTMLDivElement>(null);
//     const portalRef = useRef<HTMLDivElement>(null);
//     const textRef = useRef<HTMLDivElement>(null);
//     const subtitleRef = useRef<HTMLParagraphElement>(null);
//     const gridRef = useRef<HTMLDivElement>(null);
//     const problemsRef = useRef<HTMLDivElement>(null);
//     const dotRef = useRef<HTMLDivElement>(null);

//     useEffect(() => {
//         gsap.registerPlugin(ScrollTrigger);

//         const ctx = gsap.context(() => {
//             const tl = gsap.timeline({
//                 scrollTrigger: {
//                     trigger: containerRef.current,
//                     // start when this section's top hits the bottom of the viewport
//                     // so the portal expansion begins as the hero text starts moving up
//                     start: "top bottom",
//                     end: "+=120%",
//                     pin: true,
//                     scrub: 1,
//                 }
//             });

//             // --- Phase 1: Expansion & Reveal ---
//             tl.fromTo(portalRef.current,
//                 { clipPath: "inset(100% 40% 0% 40%)" },
//                 { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power1.inOut" }
//             );

//             const allWords = textRef.current?.querySelectorAll(".word");
//             if (allWords && allWords.length > 0) {
//                 tl.fromTo(allWords,
//                     { opacity: 0, y: 40 },
//                     { opacity: 1, y: 0, stagger: 0.02, duration: 0.8, ease: "power2.out" },
//                     "<0.2"
//                 );
//             }

//             tl.fromTo(subtitleRef.current,
//                 { opacity: 0, y: 20 },
//                 { opacity: 0.5, y: 0, duration: 0.5, ease: "power2.out" },
//                 "-=0.2"
//             );

//             // --- Phase 2: Morph to Black Hole ---
//             const nonTargetWords = textRef.current?.querySelectorAll(".word:not(.target-black):not(.target-hole)");
//             if (nonTargetWords) {
//                 tl.to([nonTargetWords, subtitleRef.current, gridRef.current], {
//                     opacity: 0,
//                     duration: 0.5,
//                     ease: "power2.inOut"
//                 }, "+=0.2"); // Overlap slightly
//             }

//             const targetBlack = textRef.current?.querySelector(".target-black");
//             const targetHole = textRef.current?.querySelector(".target-hole");

//             if (targetBlack && targetHole) {
//                 // Move words to corners (reduced distance)
//                 tl.to(targetBlack, {
//                     scale: 3,
//                     x: "-25vw",
//                     y: "-25vh",
//                     color: "#2C1810",
//                     duration: 1,
//                     ease: "power3.inOut"
//                 }, "morph");

//                 tl.to(targetHole, {
//                     scale: 3,
//                     x: "25vw",
//                     y: "25vh",
//                     color: "#2C1810",
//                     duration: 1,
//                     ease: "power3.inOut"
//                 }, "morph");

//                 // Background from Coffee to Sand
//                 tl.to(portalRef.current, {
//                     backgroundColor: "#e6dfd6",
//                     duration: 1,
//                     ease: "power2.inOut"
//                 }, "morph");
//             }

//             // --- Phase 3: The Dot Appears ---
//             tl.fromTo(dotRef.current,
//                 { scale: 0, opacity: 0 },
//                 { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.2)" } // Smoother pop
//             );

//             // --- Phase 4: Problem Reveals (Alternating Shapes) ---
//             const problems = problemsRef.current?.children;

//             if (problems) {
//                 Array.from(problems).forEach((problem, i) => {
//                     const isLeft = i % 2 === 0;
//                     const xOffset = isLeft ? "-20vw" : "20vw";

//                     // Shape Logic
//                     const isCircle = i % 2 !== 0;
//                     const borderRadius = isCircle ? "50%" : "20%";
//                     const rotation = isCircle ? 0 : 45;
//                     const scale = isCircle ? 1.5 : 1.2;

//                     // 1. Morph Dot & Move Problem Text in (Smoother)
//                     tl.to(dotRef.current, {
//                         borderRadius: borderRadius,
//                         scale: scale,
//                         rotation: rotation,
//                         backgroundColor: "#2C1810",
//                         duration: 0.8, // Slower duration
//                         ease: "power2.inOut" // Smoother ease
//                     });

//                     tl.to(problem, {
//                         opacity: 1,
//                         x: xOffset,
//                         duration: 0.8, // Matching duration
//                         ease: "power2.out"
//                     }, "<"); // Run at same time

//                     // 2. Hold for reading (Slightly longer)
//                     tl.to({}, { duration: 1 });

//                     // 3. Hide Text (Smoother exit)
//                     tl.to(problem, {
//                         opacity: 0,
//                         y: -10,
//                         duration: 0.5,
//                         ease: "power1.in"
//                     });
//                 });
//             }

//             // --- Phase 5: Final Consumption & Transition to Method ---
//             if (targetBlack && targetHole) {
//                 tl.to([targetBlack, targetHole], {
//                     x: 0,
//                     y: 0,
//                     scale: 0,
//                     opacity: 0,
//                     duration: 1.2, // Slower absorb
//                     ease: "power4.in"
//                 });
//             }

//             // Dot resets to circle for Method transition
//             tl.to(dotRef.current, {
//                 borderRadius: "50%",
//                 scale: 1,
//                 rotation: 0,
//                 duration: 0.8,
//                 ease: "power2.inOut"
//             }, "<");

//             // --- Phase 6: Exit Transition (Dot to Top & Section Reveal) ---
//             tl.to(dotRef.current, {
//                 y: "-30vh",
//                 opacity: 0,
//                 duration: 0.3,
//                 ease: "power2.in"
//             }, "+=0.1");

//             tl.to([portalRef.current, gridRef.current], {
//                 autoAlpha: 0,
//                 duration: 0.3,
//                 ease: "none"
//             }, "<");


//         }, containerRef);

//         return () => ctx.revert();
//     }, []);

//     return (
//         <section ref={containerRef} className="relative min-h-screen bg-sand overflow-hidden z-20">
//             <div
//                 ref={portalRef}
//                 className="absolute inset-0 bg-(--coffee) flex flex-col items-center justify-center pt-24 md:pt-0 overflow-hidden"
//                 style={{ clipPath: "inset(100% 40% 0% 40%)" }}
//             >
//                 {/* Background Grid */}
//                 {/* <div ref={gridRef} className="absolute inset-0 w-full h-full flex justify-center pointer-events-none">
//                     {[10, 30, 50, 70, 90].map((pos) => (
//                         <div
//                             key={pos}
//                             className="absolute -translate-x-1/2 h-full flex gap-3 justify-center opacity-10"
//                             style={{ left: `${pos}%` }}
//                         >
//                             <div className="w-px h-full bg-(--sand)"></div>
//                             <div className="w-px h-full bg-(--sand)"></div>
//                         </div>
//                     ))}
//                 </div> */}

//                 {/* Main Manifesto Text */}
//                 <div ref={textRef} className="text-center max-w-5xl px-4 relative z-10">
//                     <p className={`text-4xl md:text-6xl lg:text-7xl leading-[0.9] text-(--sand) ${bebas.className}`}>
//                         {splitManifesto("YOUR MIND IS A GALAXY. DON'T LET IT BE A BLACK HOLE.")}
//                     </p>
//                     <div className="mt-8">
//                         <p
//                             ref={subtitleRef}
//                             className="text-xs md:text-base text-(--sand) opacity-0 max-w-md mx-auto leading-relaxed tracking-wide"
//                             style={{ fontFamily: "var(--font-general)" }}
//                         >
//                             We built Serein to be the quiet space between your thoughts.
//                             No notifications. No infinite scroll. Just you and the clarity you deserve.
//                         </p>
//                     </div>
//                 </div>

//                 {/* The Morphing Shape (Center) */}
//                 <div
//                     ref={dotRef}
//                     className="absolute w-8 h-8 bg-[#2C1810] z-20 opacity-0"
//                     style={{
//                         left: "50%",
//                         top: "50%",
//                         transform: "translate(-50%, -50%)",
//                         borderRadius: "50%"
//                     }}
//                 ></div>

//                 {/* Problem Texts Container */}
//                 <div
//                     ref={problemsRef}
//                     className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
//                 >
//                     {[
//                         { title: "The Willpower Trap", desc: "Why resisting is harder than designing." },
//                         { title: "Environment Blindness", desc: "Your space shapes your mind." },
//                         { title: "The Punishment Model", desc: "Growth shouldn't feel like penance." },
//                         { title: "Copy-Paste Design", desc: "Your brain is unique. Your system isn't." }
//                     ].map((problem, i) => (
//                         <div
//                             key={i}
//                             className="absolute text-left opacity-0 w-[30vw] flex flex-col items-start"
//                             style={{
//                                 transform: "translate(0, 0)"
//                             }}
//                         >
//                             <h3 className={`text-3xl md:text-5xl text-[#2C1810] leading-none ${bebas.className}`}>
//                                 {problem.title}
//                             </h3>
//                             <p className="text-[#2C1810] opacity-80 mt-2 text-base md:text-lg font-[var(--font-general)] leading-tight">
//                                 {problem.desc}
//                             </p>
//                         </div>
//                     ))}
//                 </div>

//             </div>
//         </section>
//     );
// };

// export default FocusPortal;

"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bebas_Neue } from "next/font/google";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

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

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=150%", // Tightened even more to kill dead space
                    pin: true,
                    scrub: 1,
                }
            });

            // --- Phase 1: Expansion & Reveal ---
            tl.fromTo(portalRef.current,
                { clipPath: "inset(100% 40% 0% 40%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power1.inOut" }
            );

            const allWords = textRef.current?.querySelectorAll(".word");
            if (allWords && allWords.length > 0) {
                tl.fromTo(allWords,
                    { opacity: 0, y: 40 },
                    { opacity: 1, y: 0, stagger: 0.02, duration: 0.8, ease: "power2.out" },
                    "<0.2"
                );
            }

            tl.fromTo(subtitleRef.current,
                { opacity: 0, y: 20 },
                { opacity: 0.5, y: 0, duration: 0.5, ease: "power2.out" },
                "-=0.2"
            );

            // --- Phase 2: Morph to Black Hole ---
            const nonTargetWords = textRef.current?.querySelectorAll(".word:not(.target-black):not(.target-hole)");
            if (nonTargetWords) {
                tl.to([nonTargetWords, subtitleRef.current, gridRef.current], {
                    opacity: 0,
                    duration: 0.5,
                    ease: "power2.inOut"
                }, "+=0.2"); // Overlap slightly
            }

            const targetBlack = textRef.current?.querySelector(".target-black");
            const targetHole = textRef.current?.querySelector(".target-hole");

            if (targetBlack && targetHole) {
                // Move words to corners (reduced distance)
                tl.to(targetBlack, {
                    scale: 3,
                    x: "-25vw",
                    y: "-25vh",
                    color: "#2C1810",
                    duration: 1,
                    ease: "power3.inOut"
                }, "morph");

                tl.to(targetHole, {
                    scale: 3,
                    x: "25vw",
                    y: "25vh",
                    color: "#2C1810",
                    duration: 1,
                    ease: "power3.inOut"
                }, "morph");

                // Background from Coffee to Sand
                tl.to(portalRef.current, {
                    backgroundColor: "#e6dfd6",
                    duration: 1,
                    ease: "power2.inOut"
                }, "morph");
            }

            // --- Phase 3: The Dot Appears ---
            tl.fromTo(dotRef.current,
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.2)" } // Smoother pop
            );

            // --- Phase 4: Problem Reveals (Alternating Shapes) ---
            const problems = problemsRef.current?.children;

            if (problems) {
                Array.from(problems).forEach((problem, i) => {
                    const isLeft = i % 2 === 0;
                    const xOffset = isLeft ? "-20vw" : "20vw";

                    // Shape Logic
                    const isCircle = i % 2 !== 0;
                    const borderRadius = isCircle ? "50%" : "20%";
                    const rotation = isCircle ? 0 : 45;
                    const scale = isCircle ? 1.5 : 1.2;

                    // 1. Morph Dot & Move Problem Text in (Smoother)
                    tl.to(dotRef.current, {
                        borderRadius: borderRadius,
                        scale: scale,
                        rotation: rotation,
                        backgroundColor: "#2C1810",
                        duration: 0.8, // Slower duration
                        ease: "power2.inOut" // Smoother ease
                    });

                    tl.to(problem, {
                        opacity: 1,
                        x: xOffset,
                        duration: 0.8, // Matching duration
                        ease: "power2.out"
                    }, "<"); // Run at same time

                    // 2. Hold for reading (Slightly longer)
                    tl.to({}, { duration: 1 });

                    // 3. Hide Text (Smoother exit)
                    tl.to(problem, {
                        opacity: 0,
                        y: -10,
                        duration: 0.5,
                        ease: "power1.in"
                    });
                });
            }

            // --- Phase 5: Final Consumption & Transition to Method ---
            if (targetBlack && targetHole) {
                tl.to([targetBlack, targetHole], {
                    x: 0,
                    y: 0,
                    scale: 0,
                    opacity: 0,
                    duration: 1.2, // Slower absorb
                    ease: "power4.in"
                });
            }

            // Dot resets to circle for Method transition
            tl.to(dotRef.current, {
                borderRadius: "50%",
                scale: 1,
                rotation: 0,
                duration: 0.8,
                ease: "power2.inOut"
            }, "<");

            // --- Phase 6: Exit Transition (Dot morphs into line and shoots down to connect) ---
            const isMobile = window.innerWidth < 768;
            tl.to(dotRef.current, {
                y: "50vh", // Shoot to the bottom edge
                x: isMobile ? `-${window.innerWidth / 2 - 25}px` : "0", // Align with left edge on mobile (24px + 1px center offset to perfectly match the 2px w line), center on desktop
                width: "2px", // Squish into a line
                borderRadius: "0%",
                height: "150px", // Stretch the line
                backgroundColor: "#2C1810", // Stay coffee colored
                duration: 0.8,
                ease: "power2.in"
            });

            tl.to([portalRef.current, gridRef.current], {
                autoAlpha: 0,
                duration: 0.5,
                ease: "none"
            }, "-=0.2"); // Reveal the next section a bit earlier



        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen z-50 -mt-[100vh]">
            <div
                ref={portalRef}
                className="absolute inset-0 bg-(--coffee) flex flex-col items-center justify-center pt-24 md:pt-0 overflow-hidden"
                style={{ clipPath: "inset(100% 40% 0% 40%)" }}
            >
                {/* Background Grid */}
                {/* <div ref={gridRef} className="absolute inset-0 w-full h-full flex justify-center pointer-events-none">
                    {[10, 30, 50, 70, 90].map((pos) => (
                        <div
                            key={pos}
                            className="absolute -translate-x-1/2 h-full flex gap-3 justify-center opacity-10"
                            style={{ left: `${pos}%` }}
                        >
                            <div className="w-px h-full bg-(--sand)"></div>
                            <div className="w-px h-full bg-(--sand)"></div>
                        </div>
                    ))}
                </div> */}

                {/* Main Manifesto Text */}
                <div ref={textRef} className="text-center max-w-5xl px-4 relative z-10">
                    <p className={`text-4xl md:text-6xl lg:text-7xl leading-[0.9] text-(--sand) ${bebas.className}`}>
                        {splitManifesto("YOUR MIND IS A GALAXY. DON'T LET IT BE A BLACK HOLE.")}
                    </p>
                    <div className="mt-8">
                        <p
                            ref={subtitleRef}
                            className="text-xs md:text-base text-(--sand) opacity-0 max-w-md mx-auto leading-relaxed tracking-wide"
                            style={{ fontFamily: "var(--font-general)" }}
                        >
                            We built Serein to be the quiet space between your thoughts.
                            No notifications. No infinite scroll. Just you and the clarity you deserve.
                        </p>
                    </div>
                </div>

                {/* The Morphing Shape (Center) */}
                <div
                    ref={dotRef}
                    className="absolute w-8 h-8 bg-[#2C1810] z-20 opacity-0"
                    style={{
                        left: "50%",
                        top: "50%",
                        transform: "translate(-50%, -50%)",
                        borderRadius: "50%"
                    }}
                ></div>

                {/* Problem Texts Container */}
                <div
                    ref={problemsRef}
                    className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
                >
                    {[
                        { title: "The Willpower Trap", desc: "Why resisting is harder than designing." },
                        { title: "Environment Blindness", desc: "Your space shapes your mind." },
                        { title: "The Punishment Model", desc: "Growth shouldn't feel like penance." },
                        { title: "Copy-Paste Design", desc: "Your brain is unique. Your system isn't." }
                    ].map((problem, i) => (
                        <div
                            key={i}
                            className="absolute text-left opacity-0 w-[30vw] flex flex-col items-start"
                            style={{
                                transform: "translate(0, 0)"
                            }}
                        >
                            <h3 className={`text-3xl md:text-5xl text-[#2C1810] leading-none ${bebas.className}`}>
                                {problem.title}
                            </h3>
                            <p className="text-[#2C1810] opacity-80 mt-2 text-base md:text-lg font-[var(--font-general)] leading-tight">
                                {problem.desc}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default FocusPortal;
