"use client";

import { Bebas_Neue } from "next/font/google";
import { cn } from "@/lib/utils";
import {
    Home,
    Layers,
    Plus,
    LayoutGrid,
    Activity,
    Check,
    Circle,
    Zap,
    ArrowRight,
    MoreHorizontal,
    Battery
} from "lucide-react";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"] });

const AppInterfaceMockup = () => {
    return (
        <div className="w-full flex items-center justify-center bg-[#2C1810] py-32 z-50 overflow-hidden relative">
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('/images/noise.png')] mix-blend-overlay"></div>

            <div className="text-center mb-16 absolute top-16 w-full">
                <h2 className={cn("text-[#e6dfd6] text-3xl md:text-4xl", bebas.className)}>APP PREVIEW REFERENCE</h2>
                <p className="text-[#e6dfd6]/60 text-sm font-sans mt-2">Take a screenshot of the frame below for your Figma designs.</p>
            </div>

            {/* 9:16 Aspect Ratio Phone Frame */}
            {/* Added a thick border to simulate physical phone casing so it looks great as a standalone screenshot */}
            <div className="relative w-[375px] h-[812px] bg-[#e6dfd6] rounded-[3rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] flex flex-col border-8 border-[#1a0f0a] box-content">

                {/* Status Bar */}
                <div className="h-14 w-full px-8 flex items-end justify-between pb-2 z-20">
                    <span className="text-[14px] font-bold tracking-tight text-[#2C1810]">9:41</span>
                    <div className="flex gap-1.5 items-center">
                        <div className="w-4 h-3 bg-[#2C1810] rounded-[2px]"></div>
                        <div className="w-3 h-3 bg-[#2C1810] rounded-full"></div>
                        <Battery className="w-6 h-4 text-[#2C1810]" strokeWidth={2.5} />
                    </div>
                </div>

                {/* Header */}
                <div className="px-6 mt-6 flex justify-between items-start">
                    <div>
                        <p className="text-[#2C1810]/50 text-[10px] font-bold uppercase tracking-widest">Thursday, Oct 24</p>
                        <h1 className={cn("text-5xl text-[#2C1810] leading-[0.85] mt-1", bebas.className)}>
                            DEEP WORK<br />FOCUS
                        </h1>
                    </div>
                    {/* Minimal percentage indicator instead of giant pie chart */}
                    <div className="w-12 h-12 rounded-full border-2 border-[#2C1810] flex items-center justify-center">
                        <span className="text-[#2C1810] text-sm font-bold">82%</span>
                    </div>
                </div>

                {/* Horizontal Scrolling Stat Cards */}
                <div className="mt-8 px-6 flex gap-3 overflow-hidden">
                    <div className="min-w-[140px] bg-[#2C1810] rounded-2xl p-4 flex flex-col justify-between h-32 relative overflow-hidden">
                        <Zap className="text-[#e6dfd6] w-5 h-5 opacity-80" />
                        <div>
                            <span className="text-[#e6dfd6] text-2xl font-bold tracking-tight block">4.5 hrs</span>
                            <span className="text-[#e6dfd6]/60 text-[10px] font-bold uppercase tracking-wider">Flow State</span>
                        </div>
                        {/* Decorative circle */}
                        <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#e6dfd6]/10 rounded-full blur-xl"></div>
                    </div>
                    <div className="min-w-[140px] bg-white rounded-2xl p-4 flex flex-col justify-between h-32 border border-[#2C1810]/5">
                        <Activity className="text-[#2C1810] w-5 h-5 opacity-40" />
                        <div>
                            <span className="text-[#2C1810] text-2xl font-bold tracking-tight block">0/3</span>
                            <span className="text-[#2C1810]/60 text-[10px] font-bold uppercase tracking-wider">Distractions</span>
                        </div>
                    </div>
                </div>

                {/* Vertical Routine List */}
                <div className="px-6 py-2 mt-8 grow">
                    <div className="flex justify-between items-end mb-4">
                        <p className="text-[#2C1810]/50 text-[10px] font-bold uppercase tracking-widest">Active Architecture</p>
                        <MoreHorizontal className="text-[#2C1810]/40 w-5 h-5" />
                    </div>

                    <div className="flex flex-col gap-3">
                        {/* Task: Completed */}
                        <div className="flex items-center gap-4 group">
                            <div className="w-6 h-6 rounded-full bg-[#2C1810] flex items-center justify-center shrink-0">
                                <Check className="text-[#e6dfd6] w-3.5 h-3.5" strokeWidth={3} />
                            </div>
                            <div className="grow border-b border-[#2C1810]/10 pb-3 flex justify-between items-center">
                                <span className="text-[#2C1810]/60 line-through font-medium text-[15px]">Morning Setup</span>
                                <span className="text-[#2C1810]/40 text-xs font-mono">08:00</span>
                            </div>
                        </div>

                        {/* Task: Active */}
                        <div className="flex items-center gap-4">
                            <div className="w-6 h-6 rounded-full border-2 border-[#2C1810] flex items-center justify-center shrink-0 relative">
                                <div className="w-2.5 h-2.5 bg-[#2C1810] rounded-full"></div>
                            </div>
                            <div className="grow border-b border-[#2C1810]/10 pb-3 flex justify-between items-center">
                                <span className="text-[#2C1810] font-bold text-[15px]">Deep Work Sprint 1</span>
                                <span className="text-[#2C1810]/80 text-xs font-mono font-medium">10:00</span>
                            </div>
                        </div>

                        {/* Task: Upcoming */}
                        <div className="flex items-center gap-4 opacity-50">
                            <div className="w-6 h-6 rounded-full border-2 border-[#2C1810]/30 flex items-center justify-center shrink-0">
                            </div>
                            <div className="grow border-b border-[#2C1810]/10 pb-3 flex justify-between items-center">
                                <span className="text-[#2C1810] font-medium text-[15px]">Environment Reset</span>
                                <span className="text-[#2C1810]/80 text-xs font-mono">12:30</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 5-Tab Bottom Navigation */}
                <div className="h-24 bg-white border-t border-[#2C1810]/5 pb-4 px-6 flex items-center justify-between">
                    {/* Tab 1: Dashboard/Home */}
                    <div className="flex flex-col items-center gap-1 group w-12 cursor-pointer">
                        <Home className="text-[#2C1810] w-6 h-6" strokeWidth={2.5} />
                        <span className="text-[#2C1810] text-[9px] font-bold uppercase tracking-wider">Home</span>
                        {/* Active Indicator */}
                        <div className="w-1 h-1 bg-[#2C1810] rounded-full absolute bottom-2"></div>
                    </div>

                    {/* Tab 2: Routines / Stacks */}
                    <div className="flex flex-col items-center gap-1 opacity-40 w-12 cursor-pointer">
                        <Layers className="text-[#2C1810] w-6 h-6" strokeWidth={2} />
                        <span className="text-[#2C1810] text-[9px] font-bold uppercase tracking-wider">Stacks</span>
                    </div>

                    {/* Tab 3: Central FAB (Create/Log) - The Action Button */}
                    <div className="w-14 h-14 bg-[#2C1810] rounded-full shadow-lg flex items-center justify-center -translate-y-4 cursor-pointer">
                        <Plus className="text-[#e6dfd6] w-6 h-6" strokeWidth={2.5} />
                    </div>

                    {/* Tab 4: Environment / Spaces */}
                    <div className="flex flex-col items-center gap-1 opacity-40 w-12 cursor-pointer">
                        <LayoutGrid className="text-[#2C1810] w-6 h-6" strokeWidth={2} />
                        <span className="text-[#2C1810] text-[9px] font-bold uppercase tracking-wider">Spaces</span>
                    </div>

                    {/* Tab 5: Reflection / Analytics */}
                    <div className="flex flex-col items-center gap-1 opacity-40 w-12 cursor-pointer">
                        <Activity className="text-[#2C1810] w-6 h-6" strokeWidth={2} />
                        <span className="text-[#2C1810] text-[9px] font-bold uppercase tracking-wider">Review</span>
                    </div>
                </div>

                {/* iOS Home Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-[5px] bg-[#2C1810] rounded-full"></div>
            </div>
        </div>
    );
};

export default AppInterfaceMockup;
