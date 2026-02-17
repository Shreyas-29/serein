import GridBackground from "@/components/layout/grid-background";
import FocusPortal from "@/components/scenes/focus-portal";
import Hero from "@/components/scenes/hero";
import LogoTunnel from "@/components/scenes/logo-tunnel";
import AppShowcase from "@/components/scenes/app-showcase";

const HomePage = () => {
    return (
        <main className="w-full relative bg-(--sand) z-0">
            {/* <GridBackground /> */}

            <div className="w-full relative z-0">
                <Hero />
                <FocusPortal />
                <AppShowcase />
                <LogoTunnel />
            </div>
        </main>
    );
};

export default HomePage;
