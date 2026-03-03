import type { Metadata } from "next";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Corporate Digital Positioning | JK Technology Limited",
  description:
    "Position your established Nigerian firm for competitive advantage. We architect digital authority systems for law firms, construction, O&G, consulting, and institutions.",
  keywords:
    "corporate digital positioning, Nigerian firms, contract acceleration, authority positioning",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0F1419" />
      </head>
      <body className="bg-corporate-dark text-white antialiased">
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
