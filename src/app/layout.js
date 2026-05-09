'use client';

import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";

import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 🔥 FIX: Remove #projects from URL
    if (window.location.hash === "#projects") {
      window.history.replaceState({}, document.title, "/");
    }

    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    // ✨ SCROLL ANIMATION LOGIC
    const animateElements = document.querySelectorAll(".animate-on-scroll");
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    animateElements.forEach((el) => observer.observe(el));

    return () => animateElements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="bg-primary text-white antialiased overflow-x-hidden cursor-none">
        <CustomCursor />
        {children}
        
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 3000,
            style: {
              background: "#111827",
              color: "#ffffff",
              border: "1px solid #1e293b",
              padding: "16px",
              borderRadius: "16px",
              fontSize: "14px",
            },
            success: {
              iconTheme: {
                primary: "#3b82f6",
                secondary: "#ffffff",
              },
            },
            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#ffffff",
              },
            },
          }}
        />
      </body>
    </html>
  );
}