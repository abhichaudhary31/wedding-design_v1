import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Tiro_Devanagari_Hindi, Great_Vibes, Kaushan_Script, Dancing_Script } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const deva = Tiro_Devanagari_Hindi({
  variable: "--font-deva",
  subsets: ["devanagari", "latin"],
  weight: "400",
});
const script = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const nameFont = Dancing_Script({
  variable: "--font-name",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const brush = Kaushan_Script({
  variable: "--font-brush",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Abhishek & Stuti — Wedding Invitation",
  description: "From Muzaffarnagar to Devbhoomi — join us as Abhishek & Stuti begin forever. 15–16 Feb 2027.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#06191c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${deva.variable} ${script.variable} ${brush.variable} ${nameFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
