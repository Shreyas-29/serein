
import type { Metadata } from "next";
import { bebas, fontBase, fontHeading, general } from "@/constants/fonts";
import SmoothScroll from "@/components/smooth-scroll";
import Navbar from "@/components/navbar";
import "./globals.css";

export const metadata: Metadata = {
    title: "Serein — A Quiet Wellness Journal",
    description:
        "A calm, editorial wellness app for gentle habits, clarity, and quiet reflection.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${fontBase.variable} ${fontHeading.variable} ${general.variable} ${bebas.variable} antialiased`}>
                <Navbar />
                <SmoothScroll />
                {children}
            </body>
        </html>
    );
};
