
import type { Metadata } from "next";
import { bebas, fontBase, fontHeading, general } from "@/constants/fonts";
import SmoothScroll from "@/components/smooth-scroll";
import Navbar from "@/components/navbar";
import "./globals.css";
import { cn } from "@/lib/utils";
import { constructMetadata } from "@/lib/metadata";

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
                fontBase.variable, fontHeading.variable, general.variable, bebas.variable,
            )}>
                <Navbar />
                <SmoothScroll />
                {children}
            </body>
        </html>
    );
};
