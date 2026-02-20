import GridBackground from "@/components/layout/grid-background";
import FocusPortal from "@/components/scenes/focus-portal";
import Hero from "@/components/scenes/hero";
import LogoTunnel from "@/components/scenes/logo-tunnel";
import AppShowcase from "@/components/scenes/app-showcase";
import KineticManifesto from "@/components/scenes/kinetic-manifesto";
import ProgressionPath from "@/components/scenes/progression-path";
import AppInterfaceMockup from "@/components/scenes/app-interface-mockup";

const HomePage = () => {
    return (
        <main className="w-full relative bg-(--sand) z-0">
            {/* <GridBackground /> */}

            <div className="w-full relative z-0">
                <Hero />
                <FocusPortal />
                <ProgressionPath />
                <AppShowcase />
                <LogoTunnel />
                <AppInterfaceMockup />
            </div>
        </main>
    );
};

export default HomePage;
