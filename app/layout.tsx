import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import "./skills.css";
import { ThemeProvider } from "../components/theme-provider";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  const image = `${protocol}://${host}/og-portfolio.jpg`;
  const title = "Temuujin Gerelt-Och — AI & Software Engineering Student";
  const description = "Selected projects by Temuujin Gerelt-Och, a software engineering student at Kookmin University. Language model training, research tools, and applied machine learning.";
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
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#f7f5ef" />
        <script dangerouslySetInnerHTML={{ __html: `
          (() => {
            let theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
            try {
              const saved = localStorage.getItem("portfolio-theme");
              if (saved === "light" || saved === "dark") theme = saved;
            } catch {}
            document.documentElement.dataset.theme = theme;
            document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#181a17" : "#f7f5ef");
          })();
        ` }} />
      </head>
      <body id="top">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
