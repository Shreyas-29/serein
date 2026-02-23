import CustomCursor from "@/components/common/custom-cursor";
import PageLoader from "@/components/common/page-loader";
import Navbar from "@/components/layout/navbar";
import SmoothScroll from "@/components/layout/smooth-scroll";
import { bebas, fontBase, fontHeading, general, space } from "@/constants";
import { cn, constructMetadata } from "@/lib";
import "@/styles/globals.css";

export const metadata = constructMetadata();

const RootLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={cn(
                "antialiased bg-sand font-book",
                fontBase.variable,
                fontHeading.variable,
                general.variable,
                bebas.variable,
                space.variable,
            )}>
                <PageLoader />
                {/* <CustomCursor /> */}
                <Navbar />
                <SmoothScroll />
                {children}
            </body>
        </html>
    );
};

export default RootLayout;
