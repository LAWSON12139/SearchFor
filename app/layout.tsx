import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const image = new URL("/og.png", base).toString();
  return {
    metadataBase: base,
    title: "Style Scout · 风格雷达",
    description: "A local-first AI visual research tool that expands a phrase into artistic directions and attributed visual references.",
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title: "Style Scout · 风格雷达",
      description: "From a phrase to a visual world.",
      type: "website",
      images: [{ url: image, width: 1672, height: 941, alt: "Style Scout editorial visual map" }],
    },
    twitter: { card: "summary_large_image", title: "Style Scout · 风格雷达", description: "From a phrase to a visual world.", images: [image] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
