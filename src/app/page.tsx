import AppShowcase from "@/components/scenes/app-showcase";
import FocusPortal from "@/components/scenes/focus-portal";
import Hero from "@/components/scenes/hero";
import LogoTunnel from "@/components/scenes/logo-tunnel";
import ProgressionPath from "@/components/scenes/progression-path";

const HomePage = () => {
    return (
        <main className="w-full relative bg-(--sand) z-0">
            <div className="w-full relative z-0">
                <Hero />
                <FocusPortal />
                <ProgressionPath />
                <AppShowcase />
                <LogoTunnel />
            </div>
        </main>
    );
};

export default HomePage;
