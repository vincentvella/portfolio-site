import { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import "../styles/globals.css";
import { CursorShadowTracker } from "@/components/CursorShadowTracker";
import { WebVitalsReporter } from "@/components/WebVitalsReporter";
import { Providers } from "./providers";
import { getProfile } from "@/lib/showcase";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const description =
  "Lead Software Engineer skilled in TypeScript, React, React Native, Java, and Golang, passionate about crafting high-quality web and mobile applications.";

export async function generateMetadata(): Promise<Metadata> {
  const { languages, tools } = await getProfile();
  return {
    // Not VERCEL_URL: pages also render after the deploy, and it would put a private address in link previews.
    metadataBase: new URL("https://vincevella.com"),
    title: {
      default:
        "Vincent Vella — Lead Software Engineer & Web/Mobile App Developer",
      template: "%s | Vincent Vella",
    },
    description,
    openGraph: {
      title: "Vincent Vella",
      description,
      url: "/",
      siteName: "Portfolio",
      images: [
        {
          url: "/images/avatar-illustration.jpeg",
          width: 1200,
          height: 1200,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    icons: {
      icon: [
        { url: "/favicon/favicon-16x16.png" },
        { url: "/favicon/favicon-32x32.png" },
      ],
      apple: [{ url: "/favicon/apple-touch-icon.png" }],
      shortcut: [{ url: "/favicon/favicon.ico" }],
    },
    robots: "index, follow",
    manifest: "/favicon/site.webmanifest",
    creator: "Vince Vella",
    applicationName: "Portfolio Site",
    keywords: Array.from(
      new Set([...languages.flatMap(({ names }) => names), ...tools]),
    ),
    formatDetection: {
      telephone: true,
      email: true,
      url: true,
    },
    other: {
      darkreader: "vellapps",
      "darkreader-lock": "true",
    },
    twitter: {
      creator: "@vellapps",
      site: "@vellapps",
      card: "summary_large_image",
      description,
      images: [
        {
          url: "/images/avatar-illustration.jpeg",
          width: 1200,
          height: 1200,
        },
      ],
      title: "Vincent Vella — Portfolio",
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f1" },
    { media: "(prefers-color-scheme: dark)", color: "#131313" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning={true} lang="en">
      <head>
        <meta name="darkreader-lock" />
        <script
          defer
          src="/_/u.js"
          data-website-id="b78a678b-8758-4370-8690-078104b4fcc8"
          data-host-url="/_/u"
        ></script>
      </head>
      <body
        suppressHydrationWarning={true}
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}
      >
        <CursorShadowTracker />
        <WebVitalsReporter />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
