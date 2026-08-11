import type { Metadata, Viewport } from "next";
import { Albert_Sans, Fragment_Mono } from "next/font/google";
import "./globals.css";

const albertSans = Albert_Sans({
  variable: "--font-albert-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

export const viewport: Viewport = {
  themeColor: "#edf5ff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Badhon Hossain — Software Engineering Graduate",
  description:
    "Personal portfolio and technical archive of Badhon Hossain, Software Engineering graduate from Daffodil International University focusing on software systems, machine learning, and technology.",
  keywords: [
    "Badhon Hossain",
    "Software Engineer",
    "Computer Science",
    "Machine Learning",
    "Portfolio",
    "Daffodil International University",
  ],
  authors: [{ name: "Badhon Hossain" }],
  openGraph: {
    title: "Badhon Hossain — Software Engineering Graduate",
    description:
      "Motivated and adaptable Software Engineering graduate with strong communication, leadership, and organizational skills.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${fragmentMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#edf5ff] text-[#0d1117] font-sans antialiased selection:bg-[#0d1117] selection:text-[#edf5ff]">
        {children}
      </body>
    </html>
  );
}
