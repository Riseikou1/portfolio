import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import "./skills.css";
import "./motion.css";
import { ThemeProvider } from "../components/theme-provider";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  const image = `${protocol}://${host}/og.png`;
  const title = "Temuujin Gerelt-Och — AI Researcher & Software Engineering Student";
  const description = "Portfolio of Temuujin Gerelt-Och. Exploring research, machine learning, and intelligent systems.";
  return {
    title,
    description,
    icons: {
      icon: [
        { url: "/gt.svg", sizes: "any", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
        { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/site-manifest.json",
    openGraph: { title, description, type: "website", images: [{ url: image, width: 1200, height: 630, alt: "Temuujin Gerelt-Och portfolio" }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#151515" />
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.getItem("portfolio-theme") === "light") {
              document.documentElement.dataset.theme = "light";
            }
          } catch {}
          try {
            if (location.pathname === "/" && !location.hash &&
                performance.getEntriesByType("navigation")[0]?.type !== "back_forward" &&
                !matchMedia("(prefers-reduced-motion: reduce)").matches) {
              const root = document.documentElement;
              const events = ["scroll", "pointerdown", "keydown", "focusin"];
              const settle = () => {
                root.classList.remove("arrive");
                events.forEach(type => window.removeEventListener(type, settle));
              };
              events.forEach(type => window.addEventListener(type, settle, { passive: true }));
              root.classList.add("arrive");
              setTimeout(settle, 3600);
            }
          } catch {}
        ` }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
