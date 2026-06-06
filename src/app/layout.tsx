import type { Metadata, Viewport } from "next";
import { playfair, inter, dancingScript } from "@/lib/fonts";
import { LenisProvider } from "@/components/providers/LenisProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inampudi Arjuna Rao — A Life Dedicated To Cinema",
  description:
    "An interactive documentary about Inampudi Arjuna Rao — film technician, photographer, journalist, critic, mentor, and President of the Telugu Film Journalists Association. Nandi Award winner for Best Film Critic.",
  keywords: [
    "Inampudi Arjuna Rao",
    "Telugu film critic",
    "Nandi Award",
    "Telugu Film Journalists Association",
    "cinema",
    "documentary",
  ],
  openGraph: {
    title: "Inampudi Arjuna Rao — A Life Dedicated To Cinema",
    description: "A boy who loved movies never stopped chasing cinema.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${dancingScript.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background text-paper antialiased overflow-x-hidden">
        {/* Film grain — CSS-only, fixed overlay, zero JS */}
        <div className="film-grain-overlay" aria-hidden="true" />

        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
