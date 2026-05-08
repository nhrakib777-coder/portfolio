'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useMemo } from 'react';
import {
  FaGithub, FaLinkedin, FaFacebook, FaInstagram
} from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";

export default function Hero() {
  const texts = useMemo(() => [
    "Frontend Developer",
    "React.js Developer",
    "Next.js Developer",
    "MERN Stack Learner",
    "Web Designer"
  ], []);

  const [index, setIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeSpeed = isDeleting ? 60 : 120;

    const handleTyping = () => {
      const fullText = texts[index];
      const newText = isDeleting
        ? fullText.substring(0, currentText.length - 1)
        : fullText.substring(0, currentText.length + 1);

      setCurrentText(newText);

      if (!isDeleting && newText === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && newText === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % texts.length);
      }
    };

    const timer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, index, texts]);

  return (
    <section id="home" className="min-h-screen pt-24 pb-16 px-4 flex items-center bg-bg-primary">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div className="order-2 md:order-1">
          <p className="text-blue-400 text-md mb-2">Hi, I am</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Nur Hasan Rakib</h1>

          <h2 className="text-xl text-gray-400 mb-6 h-6 tracking-wider">
            {currentText}
            <span className="ml-1 animate-pulse">|</span>
          </h2>

          <p className="text-gray-400 text-sm mb-8 max-w-md">
            Passionate about crafting exceptional digital experiences through clean code and innovative solutions.
          </p>

          <div className="flex gap-4 mb-8">
            <Link
              href="/my-professional-cv.pdf"
              download="Nur-Hasan-Rakib-Resume.pdf"
              className="bg-blue-600/80 hover:bg-blue-700/50 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition"
            >
              <MdOutlineFileDownload />
              Download Resume
            </Link>
          </div>

          <div className="flex gap-4 mt-6">
            <Link
              href="https://github.com/nhrakib777-coder"
              target="_blank"
              className="text-gray-400 hover:text-blue-400 text-2xl transition"
            >
              <FaGithub />
            </Link>
            <Link
              href="https://www.linkedin.com/in/nrakib/"
              target="_blank"
              className="text-gray-400 hover:text-blue-400 text-2xl transition"
            >
              <FaLinkedin />
            </Link>
            <Link
              href="https://www.facebook.com/nhrakib0/"
              target="_blank"
              className="text-gray-400 hover:text-blue-400 text-2xl transition"
            >
              <FaFacebook />
            </Link>
            <Link
              href="https://www.instagram.com/peradoxical.here?igsh=aDJudjl6ZHV3aTZ3"
              target="_blank"
              className="text-gray-400 hover:text-blue-400 text-2xl transition"
            >
              <FaInstagram />
            </Link>
          </div>
        </div>

        {/* RIGHT PROFILE IMAGE ✅ EXACT LIKE YOUR IMAGE */}
        <div className="order-1 md:order-2 flex justify-center items-center">
          <div className="relative w-70 h-70 md:w-[320px] md:h-80 ">
            
            {/* Soft light blur background */}
            <div className="absolute inset-0 w-80 h-80 bg-linear-to-t from-purple-800 via-violet-800  to-blue-800 rotate-105  rounded-2xl"></div>
            
            {/* Profile Image */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden   ">
              <Image
                src="/profilepic.jpeg"
                alt="Profile"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}