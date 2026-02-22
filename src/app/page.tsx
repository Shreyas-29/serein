import GridBackground from "@/components/layout/grid-background";
import FocusPortal from "@/components/scenes/focus-portal";
import Hero from "@/components/scenes/hero";
import LogoTunnel from "@/components/scenes/logo-tunnel";
import AppShowcase from "@/components/scenes/app-showcase";
import KineticManifesto from "@/components/scenes/kinetic-manifesto";
import ProgressionPath from "@/components/scenes/progression-path";
import Subtraction from "@/components/scenes/subtraction";
import ContextSwitcher from "@/components/scenes/context-switcher";
import Echoes from "@/components/scenes/echoes";
import ZenithFooter from "@/components/scenes/zenith-footer";

const HomePage = () => {
    return (
        <main className="w-full relative z-0">
            {/* <GridBackground /> */}

            <div className="w-full relative z-0 bg-(--sand)">
                <Hero />
                <FocusPortal />
                <ProgressionPath />
                <AppShowcase />
                <Subtraction />
                {/* <ContextSwitcher /> */}
                <Echoes />
                <LogoTunnel />
                <ZenithFooter />
            </div>
        </main>
    );
};

export default HomePage;
