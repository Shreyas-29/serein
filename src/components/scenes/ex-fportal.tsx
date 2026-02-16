// "use client";

// import { useEffect, useRef } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { Bebas_Neue } from "next/font/google";
// import { Brain, Layers, LineChart, ChevronRight } from "lucide-react";

// const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

// // --- Helper Functions ---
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

//     // System / Phone Refs
//     const phonePinRef = useRef<HTMLDivElement>(null);
//     const phoneWrapperRef = useRef<HTMLDivElement>(null);
//     const phoneDotRef = useRef<HTMLDivElement>(null);
//     const featureContainerRef = useRef<HTMLDivElement>(null);

//     useEffect(() => {
//         gsap.registerPlugin(ScrollTrigger);

//         const portalCtx = gsap.context(() => {
//             const tl = gsap.timeline({
//                 scrollTrigger: {
//                     trigger: containerRef.current,
//                     start: "top top",
//                     end: "+=350%",
//                     pin: true,
//                     scrub: 1,
//                 }
//             });

//             // --- 1. Portal Opening ---
//             tl.fromTo(portalRef.current,
//                 { clipPath: "inset(100% 40% 0% 40%)" },
//                 { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power2.inOut" }
//             );

//             // --- 2. Text Reveal ---
//             const allWords = textRef.current?.querySelectorAll(".word");
//             if (allWords) {
//                 tl.fromTo(allWords,
//                     { opacity: 0, y: 40 },
//                     { opacity: 1, y: 0, stagger: 0.03, duration: 0.8, ease: "power2.out" },
//                     "<0.2"
//                 );
//             }
//             tl.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 0.5, y: 0, duration: 0.6 }, "-=0.4");

//             // --- 3. Consolidate to Chaos (Black Hole) ---
//             const nonTargetWords = textRef.current?.querySelectorAll(".word:not(.target-black):not(.target-hole)");
//             tl.to([nonTargetWords, subtitleRef.current, gridRef.current], {
//                 opacity: 0, duration: 0.5
//             }, "+=0.2");

//             const targetBlack = textRef.current?.querySelector(".target-black");
//             const targetHole = textRef.current?.querySelector(".target-hole");

//             if (targetBlack && targetHole) {
//                 tl.to(targetBlack, { scale: 4, x: "-30vw", y: "-30vh", color: "#2C1810", duration: 1.2, ease: "power2.inOut" }, "morph");
//                 tl.to(targetHole, { scale: 4, x: "30vw", y: "30vh", color: "#2C1810", duration: 1.2, ease: "power2.inOut" }, "morph");
//                 tl.to(portalRef.current, { backgroundColor: "#e6dfd6", duration: 1.0, ease: "power2.inOut" }, "morph");
//             }

//             // --- 4. Dot Appears ---
//             tl.fromTo(dotRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.2)" });

//             // --- 5. Problems Sequence ---
//             const problems = problemsRef.current?.children;
//             if (problems && problems.length > 0) {
//                 Array.from(problems).forEach((problem, i) => {
//                     const isLeft = i % 2 === 0;
//                     const xOffset = isLeft ? "-22vw" : "22vw";
//                     const isCircle = i % 2 !== 0;

//                     tl.to(dotRef.current, {
//                         borderRadius: isCircle ? "50%" : "15%",
//                         scale: isCircle ? 1.6 : 1.3,
//                         rotation: isCircle ? 0 : 45,
//                         duration: 0.6,
//                         ease: "power2.inOut"
//                     });

//                     tl.to(problem, { opacity: 1, x: xOffset, duration: 0.6, ease: "power2.out" }, "<");
//                     tl.to({}, { duration: 0.35 }); // Short read hold
//                     tl.to(problem, { opacity: 0, y: -20, duration: 0.4, ease: "power1.in" });
//                 });
//             }

//             // Clear Chaos Words
//             if (targetBlack && targetHole) {
//                 tl.to([targetBlack, targetHole], { opacity: 0, scale: 0, duration: 0.6 });
//             }

//             // --- 6. Implode the Black Hole ---
//             tl.to(dotRef.current, { scale: 0.05, duration: 0.25, ease: "power4.in" });
//             tl.to(dotRef.current, { opacity: 0, duration: 0.1 }, "<0.1");
//             tl.to(portalRef.current, { opacity: 0, duration: 0.4, ease: "power2.out" }, "-=0.1");
//         }, containerRef);

//         const phoneCtx = gsap.context(() => {
//             if (!phonePinRef.current) return;
//             const tl = gsap.timeline({
//                 scrollTrigger: {
//                     trigger: phonePinRef.current,
//                     start: "top top",
//                     end: "+=200%",
//                     pin: true,
//                     scrub: 1,
//                 }
//             });

//             tl.fromTo(phoneDotRef.current,
//                 { scale: 0, opacity: 0 },
//                 { scale: 1, opacity: 1, duration: 0.2, ease: "power2.out" }
//             );
//             tl.to(phoneDotRef.current, { scale: 0.05, opacity: 0, duration: 0.25, ease: "power4.in" });

//             tl.fromTo(phoneWrapperRef.current,
//                 { opacity: 0, scale: 0.85, y: 40 },
//                 { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "power2.out" },
//                 "<0.05"
//             );

//             const features = featureContainerRef.current?.querySelectorAll(".feature-card");
//             if (features) {
//                 Array.from(features).forEach((feature, i) => {
//                     const line = feature.querySelector(".feature-line");
//                     tl.fromTo(feature,
//                         { opacity: 0, x: i % 2 === 0 ? -60 : 60, y: 10 },
//                         { opacity: 1, x: 0, y: 0, duration: 0.7, ease: "power2.out" },
//                         "+=0.15"
//                     );
//                     if (line) {
//                         tl.to(line, { scaleX: 1, duration: 0.5, ease: "power2.out" }, "<");
//                     }
//                     tl.to({}, { duration: 0.5 });
//                 });
//             }
//         }, phonePinRef);

//         return () => {
//             portalCtx.revert();
//             phoneCtx.revert();
//         };
//     }, []);

//     const featuresList = [
//         { title: "Identity", desc: "Track who you're becoming, not just what you do. Shift metrics from output to outcome.", icon: Brain },
//         { title: "Environment", desc: "Design your space. Make the right choice easy with tools to optimize your surroundings.", icon: Layers },
//         { title: "Stacking", desc: "Chain habits together. Build unbreakable momentum without relying on willpower.", icon: LineChart },
//         { title: "Reflection", desc: "Review your data. Iterate your system. Continuous improvement, visualized.", icon: ChevronRight },
//     ];

//     return (
//         <>
//             <section ref={containerRef} className="relative z-50 bg-(--sand) overflow-hidden min-h-screen font-sans">

//                 {/* 1. Portal Opening & Text (Standard) */}
//                 <div
//                     ref={portalRef}
//                     className="absolute inset-0 bg-(--coffee) flex flex-col items-center justify-center pt-24 md:pt-0 overflow-hidden z-20"
//                     style={{ clipPath: "inset(100% 40% 0% 40%)" }}
//                 >
//                     {/* Background Grid */}
//                     <div ref={gridRef} className="absolute inset-0 w-full h-full flex justify-center pointer-events-none">
//                         {[10, 30, 50, 70, 90].map((pos) => (
//                             <div key={pos} className="absolute -translate-x-1/2 h-full flex gap-3 justify-center opacity-10" style={{ left: `${pos}%` }}>
//                                 <div className="w-px h-full bg-(--sand)"></div>
//                                 <div className="w-px h-full bg-(--sand)"></div>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Manifesto Text */}
//                     <div ref={textRef} className="text-center max-w-5xl px-4 relative z-10">
//                         <p className={`text-4xl md:text-6xl lg:text-7xl leading-[0.9] text-(--sand) ${bebas.className}`}>
//                             {splitManifesto("YOUR MIND IS A GALAXY. DON'T LET IT BE A BLACK HOLE.")}
//                         </p>
//                         <div className="mt-8">
//                             <p ref={subtitleRef} className="text-xs md:text-base text-(--sand) opacity-0 max-w-md mx-auto leading-relaxed tracking-wide font-sans">
//                                 We built Serein to be the quiet space between your thoughts.
//                             </p>
//                         </div>
//                     </div>

//                     {/* Problems Sequence Container */}
//                     <div ref={problemsRef} className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
//                         {[
//                             { title: "The Willpower Trap", desc: "Why resisting is harder than designing." },
//                             { title: "Environment Blindness", desc: "Your space shapes your mind." },
//                             { title: "The Punishment Model", desc: "Growth shouldn't feel like penance." },
//                             { title: "Copy-Paste Design", desc: "Your brain is unique. Your system isn't." }
//                         ].map((problem, i) => (
//                             <div key={i} className="absolute text-left opacity-0 w-[80vw] md:w-[35vw] flex flex-col items-start">
//                             <h3 className={`text-3xl md:text-5xl text-[#F9F7F2] leading-none ${bebas.className}`}>
//                                 {problem.title}
//                             </h3>
//                             <p className="text-[#F9F7F2] opacity-80 mt-2 text-base md:text-xl font-sans leading-tight">
//                                 {problem.desc}
//                             </p>
//                             </div>
//                         ))}
//                     </div>

//                     {/* Morphing Dot (The "Seed") */}
//                     <div
//                         ref={dotRef}
//                     className="absolute w-10 h-10 bg-[#F9F7F2] z-30 opacity-0 shadow-[0_10px_30px_rgba(44,24,16,0.25)]"
//                         style={{
//                             left: "50%",
//                             top: "50%",
//                             transform: "translate(-50%, -50%)",
//                             borderRadius: "50%"
//                         }}
//                     ></div>
//                 </div>
//             </section>

//             {/* 2. Heading / Description (Normal Scroll) */}
//             <section className="relative bg-(--sand) font-sans">
//                 <div className="min-h-[45vh] flex flex-col items-center justify-center text-center px-4 pt-16 pb-16">
//                     <h2 className={`text-[#2C1810] text-5xl md:text-7xl ${bebas.className} mb-4`}>
//                         YOUR SYSTEM, ANYWHERE.
//                     </h2>
//                     <p className="text-[#2C1810]/70 font-serif max-w-md mx-auto text-lg mb-6">
//                         A guided methodology designed to regulate your focus, deepen clarity, and bring structure to your daily life.
//                     </p>
//                     <button className="bg-[#2C1810] text-[#F9F7F2] px-8 py-3 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-[#D4AF37] transition-colors duration-300">
//                         Download App
//                     </button>
//                 </div>

//                 {/* 3. Pinned Phone + Features */}
//                 <div ref={phonePinRef} className="relative h-screen">
//                     <div
//                         ref={phoneDotRef}
//                         className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-[#2C1810] rounded-full"
//                     />
//                     <div className="absolute inset-0 flex items-center justify-center">
//                         <div className="relative mt-28 md:mt-32">
//                             <div
//                                 ref={phoneWrapperRef}
//                                 className="relative w-[300px] h-[600px] md:w-[350px] md:h-[700px] opacity-0 scale-95"
//                             >
//                                 <Image
//                                     src="/images/mockup.png"
//                                     alt="Serein phone mockup"
//                                     fill
//                                     priority
//                                     className="object-contain"
//                                 />
//                             </div>
//                         </div>
//                     </div>

//                     {/* Features Overlay (Left/Right Layout) */}
//                     <div
//                         ref={featureContainerRef}
//                         className="absolute inset-0 pointer-events-none z-40 flex flex-col justify-center px-4 md:px-12 items-center"
//                     >
//                         {/* We use a max-width container to align features relative to the phone */}
//                         <div className="w-full max-w-[1200px] h-[600px] md:h-[700px] relative mt-24 md:mt-32">

//                             {/* Feature 1: Top Left */}
//                             <div className="feature-card absolute left-0 lg:left-0 top-[16%] max-w-xs opacity-0">
//                                 <div className="relative bg-[#F9F7F2] p-6 rounded-2xl border-[0.5px] border-[#4B3621]/25">
//                                     <div className="feature-line absolute left-full top-1/2 -translate-y-1/2 h-px w-[120px] md:w-[180px] bg-[#4B3621]/40 origin-left scale-x-0" />
//                                     <div className="w-10 h-10 bg-[#2C1810]/5 rounded-full flex items-center justify-center mb-4">
//                                         <Brain className="text-[#2C1810] w-5 h-5" />
//                                     </div>
//                                     <h3 className={`text-2xl text-[#2C1810] ${bebas.className} mb-2`}>{featuresList[0].title}</h3>
//                                     <p className="text-[#2C1810]/70 font-serif text-sm leading-relaxed">
//                                         {featuresList[0].desc}
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* Feature 2: Top Right */}
//                             <div className="feature-card absolute right-0 lg:right-0 top-[30%] max-w-xs opacity-0">
//                                 <div className="relative bg-[#F9F7F2] p-6 rounded-2xl border-[0.5px] border-[#4B3621]/25 text-right flex flex-col items-end">
//                                     <div className="feature-line absolute right-full top-1/2 -translate-y-1/2 h-px w-[120px] md:w-[180px] bg-[#4B3621]/40 origin-right scale-x-0" />
//                                     <div className="w-10 h-10 bg-[#2C1810]/5 rounded-full flex items-center justify-center mb-4">
//                                         <Layers className="text-[#2C1810] w-5 h-5" />
//                                     </div>
//                                     <h3 className={`text-2xl text-[#2C1810] ${bebas.className} mb-2`}>{featuresList[1].title}</h3>
//                                     <p className="text-[#2C1810]/70 font-serif text-sm leading-relaxed">
//                                         {featuresList[1].desc}
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* Feature 3: Bottom Left */}
//                             <div className="feature-card absolute left-0 lg:left-0 bottom-[22%] max-w-xs opacity-0">
//                                 <div className="relative bg-[#F9F7F2] p-6 rounded-2xl border-[0.5px] border-[#4B3621]/25">
//                                     <div className="feature-line absolute left-full top-1/2 -translate-y-1/2 h-px w-[120px] md:w-[180px] bg-[#4B3621]/40 origin-left scale-x-0" />
//                                     <div className="w-10 h-10 bg-[#2C1810]/5 rounded-full flex items-center justify-center mb-4">
//                                         <LineChart className="text-[#2C1810] w-5 h-5" />
//                                     </div>
//                                     <h3 className={`text-2xl text-[#2C1810] ${bebas.className} mb-2`}>{featuresList[2].title}</h3>
//                                     <p className="text-[#2C1810]/70 font-serif text-sm leading-relaxed">
//                                         {featuresList[2].desc}
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* Feature 4: Bottom Right */}
//                             <div className="feature-card absolute right-0 lg:right-0 bottom-[10%] max-w-xs opacity-0">
//                                 <div className="relative bg-[#F9F7F2] p-6 rounded-2xl border-[0.5px] border-[#4B3621]/25 text-right flex flex-col items-end">
//                                     <div className="feature-line absolute right-full top-1/2 -translate-y-1/2 h-px w-[120px] md:w-[180px] bg-[#4B3621]/40 origin-right scale-x-0" />
//                                     <div className="w-10 h-10 bg-[#2C1810]/5 rounded-full flex items-center justify-center mb-4">
//                                         <ChevronRight className="text-[#2C1810] w-5 h-5" />
//                                     </div>
//                                     <h3 className={`text-2xl text-[#2C1810] ${bebas.className} mb-2`}>{featuresList[3].title}</h3>
//                                     <p className="text-[#2C1810]/70 font-serif text-sm leading-relaxed">
//                                         {featuresList[3].desc}
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </>
//     );
// };

// export default FocusPortal;