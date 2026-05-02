import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WayWise — Plan your next trip in 60 seconds",
  description:
    "Swipe places. Let AI build your perfect itinerary. WayWise is the AI-powered travel planner with a social layer — for solo travelers, girlies, and adventure seekers.",
  keywords: ["travel app", "AI travel planner", "trip planner", "travel buddies", "WayWise"],
  openGraph: {
    title: "WayWise — Plan your next trip in 60 seconds",
    description: "Swipe places. Let AI build your perfect itinerary.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0F1A] text-white">
        {children}
      </body>
    </html>
  );
}
