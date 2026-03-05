import { bebas, general, space } from "@/constants";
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
                "antialiased bg-sand font-book font-general",
                general.variable,
                bebas.variable,
                space.variable,
            )}>
                {children}
            </body>
        </html>
    );
};

export default RootLayout;
