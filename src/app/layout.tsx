import Navbar from "@/components/navbar";
import SmoothScroll from "@/components/smooth-scroll";
import PageLoader from "@/components/page-loader";
import CustomCursor from "@/components/custom-cursor";
import { bebas, fontBase, fontHeading, general, space } from "@/constants/fonts";
import { constructMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import "@/styles/globals.css";

export const metadata = constructMetadata();

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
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
                <CustomCursor />
                <Navbar />
                <SmoothScroll />
                {children}
            </body>
        </html>
    );
};
