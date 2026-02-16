import Hero from "@/components/scenes/hero";
import FocusPortal from "@/components/scenes/focus-portal";
import Problem from "@/components/scenes/problem";
import LogoTunnel from "@/components/scenes/logo-tunnel";
import GridBackground from "@/components/layout/grid-background";

const HomePage = () => {
    return (
        <main className="w-full relative bg-(--sand) min-h-[200vh] z-0">
            <GridBackground />

            <div className="w-full relative z-0">
                <Hero />
                <FocusPortal />
                <Problem />
                <LogoTunnel />
            </div>
        </main>
    );
};

export default HomePage;
