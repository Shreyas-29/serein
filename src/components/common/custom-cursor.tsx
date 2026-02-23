"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const CustomCursor = () => {

    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 1 });

        const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3" });
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3" });

        const handleMouseMove = (e: MouseEvent) => {
            xTo(e.clientX);
            yTo(e.clientY);
        };

        const handleMouseDown = () => gsap.to(cursor, { scale: 0.8, duration: 0.2 });
        const handleMouseUp = () => gsap.to(cursor, { scale: 1, duration: 0.2 });

        const handleMouseEnterLink = () => gsap.to(cursor, { scale: 2.5, duration: 0.3, ease: "power2.out" });
        const handleMouseLeaveLink = () => gsap.to(cursor, { scale: 1, duration: 0.3, ease: "power2.out" });

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseup", handleMouseUp);

        const links = document.querySelectorAll("a, button");
        links.forEach(link => {
            link.addEventListener("mouseenter", handleMouseEnterLink);
            link.addEventListener("mouseleave", handleMouseLeaveLink);
        });

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mousedown", handleMouseDown);
            window.removeEventListener("mouseup", handleMouseUp);
            links.forEach(link => {
                link.removeEventListener("mouseenter", handleMouseEnterLink);
                link.removeEventListener("mouseleave", handleMouseLeaveLink);
            });
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full z-1000 pointer-events-none mix-blend-difference"
        />
    );
};

export default CustomCursor;
