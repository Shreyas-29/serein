
import { Metadata, Viewport } from "next";

interface MetadataProps {
    title?: string;
    description?: string;
    image?: string;
    icons?: Metadata["icons"];
    keywords?: string[];
    author?: string;
    twitterHandle?: string;
    locale?: string;
    robots?: string;
    canonical?: string;
    openGraph?: Metadata["openGraph"];
    alternates?: Record<string, string>;
    manifest?: string;
    appleWebApp?: Metadata["appleWebApp"];
    formatDetection?: Metadata["formatDetection"];
    viewport?: Viewport;
}

const APP_NAME = "Serein";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://serein.heyshreyas.com";
const APP_DESCRIPTION = "Build habits gently without the pressure of chasing perfection. A mindful habit tracker for daily reflection and growth.";
const AUTHOR_NAME = "Shreyas Sihasane";
const TWITTER_HANDLE = "@shreyassihasane";

export const constructMetadata = ({
    title = `${APP_NAME} - Mindful Habit Tracker`,
    description = APP_DESCRIPTION,
    image = "/images/og-image.png",
    icons = [
        {
            rel: "icon",
            type: "image/svg+xml",
            url: "/icons/icon.svg",
        },
    ],
    keywords = [
        "habit tracker",
        "habit stacking",
        "daily reflection",
        "progress insights",
        "smart streaks",
        "productivity",
        "mindful habit builder",
        "growth mindset",
        "personal development",
        "Serein app",
    ],
    author = AUTHOR_NAME,
    twitterHandle = TWITTER_HANDLE,
    locale = "en_US",
    robots = "index, follow",
    canonical = APP_URL,
    alternates = {},
    manifest = "/manifest.json",
    appleWebApp = {
        capable: true,
        statusBarStyle: "black-translucent",
        title: APP_NAME,
    },
    formatDetection = {
        telephone: false,
    },
}: MetadataProps = {}): Metadata => {
    const metadataBase = new URL(APP_URL);

    const imageUrl = image
        ? image.startsWith("http")
            ? image
            : new URL(image, metadataBase).toString()
        : null;

    return {
        metadataBase,
        title: {
            template: `%s | ${APP_NAME}`,
            default: title,
        },
        description,
        icons,
        keywords,
        authors: [{ name: author }],
        creator: author,
        publisher: AUTHOR_NAME,
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1,
            },
        },
        alternates: {
            canonical,
        },

        openGraph: {
            type: "website",
            siteName: APP_NAME,
            title,
            description,
            url: APP_URL,
            ...(imageUrl && {
                images: [{
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: `${APP_NAME} - Build habits gently`,
                    type: "image/png",
                }]
            }),
            locale,
        },

        twitter: {
            card: "summary_large_image",
            site: twitterHandle,
            creator: twitterHandle,
            title,
            description,
            ...(imageUrl && {
                images: [{
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: `${APP_NAME} - Build habits gently`,
                }]
            }),
        },

        verification: {
            google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },

        category: "technology",
        classification: "Design Tool",

        other: {
            "og:image:type": "image/png",
            "og:image:width": "1200",
            "og:image:height": "630",
            "theme-color": "#09090B",
            "color-scheme": "dark",
            "msapplication-TileColor": "#09090B",
        },

        applicationName: APP_NAME,
        referrer: "origin-when-cross-origin",
        manifest,
        appleWebApp,
        formatDetection,
    };
};
