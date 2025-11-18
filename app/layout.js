import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import localFont from "next/font/local";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const cobeHeavy = localFont({
  src: [
    {
      path: "../public/fonts/Cobe-Heavy.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-cobe-heavy",
  display: "swap",
});
const cobeRegular = localFont({
  src: "../public/fonts/Cobe-Regular.woff2",
  weight: "400", // Regular
  variable: "--font-cobe-regular",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Chequeame",
  description: "Chequeame App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${cobeHeavy.variable} ${cobeRegular.variable}  antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
