import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ContactModalProvider } from "../components/ContactModalContext";
import { NavigationProgress } from "../components/NavigationProgress";

/*
 * Fonts are self-hosted (src/fonts, Latin subset, variable weight) rather
 * than fetched from Google at build time: Google sometimes serves font URLs
 * that Turbopack's next/font/google can't resolve, which failed the Vercel
 * build. Same families and weights as before.
 */

/* Futura stand-in — geometric, single-storey 'a'. Swap for licensed Futura
   by replacing the file below; --font-jost is the only hook. */
const jost = localFont({
  variable: "--font-jost",
  src: "../fonts/Jost-Variable.woff2",
  weight: "300 700",
  display: "swap",
});

const garamond = localFont({
  variable: "--font-garamond",
  src: [
    { path: "../fonts/EBGaramond-Variable.woff2", weight: "400 500", style: "normal" },
    { path: "../fonts/EBGaramond-Italic-Variable.woff2", weight: "400 500", style: "italic" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TFA Studios | Creative Agency & Media Production",
  description:
    "TFA Studios is a creative agency and media production house built on vision, precision, and the belief that great work changes everything.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jost.variable} ${garamond.variable} antialiased`}>
        <ContactModalProvider>
          <NavigationProgress />
          <Navbar />
          {children}
          <Footer />
        </ContactModalProvider>
      </body>
    </html>
  );
}
