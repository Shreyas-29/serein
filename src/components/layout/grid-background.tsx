"use client";

import { cn } from "@/lib";

const GridBackground = () => {
    return (
        <div className="absolute inset-0 w-full h-full flex justify-center pointer-events-none z-0">
            {[10, 30, 50, 70, 90].map((pos) => (
                <div
                    key={`desktop-${pos}`}
                    className="absolute -translate-x-1/2 h-full hidden md:flex gap-3 justify-center opacity-10"
                    style={{ left: `${pos}%` }}
                >
                    <div className="w-px h-full bg-coffee"></div>
                    <div className="w-px h-full bg-coffee"></div>
                </div>
            ))}

            {[18, 50, 82].map((pos) => (
                <div
                    key={`mobile-${pos}`}
                    className="absolute -translate-x-1/2 h-full flex md:hidden gap-3 justify-center opacity-10"
                    style={{ left: `${pos}%` }}
                >
                    <div className="w-px h-full bg-coffee"></div>
                    <div className="w-px h-full bg-coffee"></div>
                </div>
            ))}
        </div>
    );
};

export default GridBackground;
