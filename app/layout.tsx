import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ScrollStart } from "./scroll-start";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jacob-mccarthy.com"),
  title: "Jacob McCarthy | About & Projects",
  description:
    "Jacob McCarthy is a curious builder working across AI strategy, data, product, and deployment. Explore his background and projects.",
  alternates: { canonical: "/" }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ScrollStart />
        {children}
      </body>
    </html>
  );
}
