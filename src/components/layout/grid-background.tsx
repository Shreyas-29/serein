"use client";

import React from "react";

const GridBackground = () => {
    return (
        <div className="absolute inset-0 w-full h-full flex justify-center pointer-events-none z-0">
            {[10, 30, 50, 70, 90].map((pos) => (
                <div
                    key={pos}
                    className="absolute -translate-x-1/2 h-full flex gap-3 justify-center opacity-10"
                    style={{ left: `${pos}%` }}
                >
                    <div className="w-px h-full bg-(--coffee)"></div>
                    <div className="w-px h-full bg-(--coffee)"></div>
                </div>
            ))}
        </div>
    );
};

export default GridBackground;
