'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useMemo } from 'react';
import { motion } from "framer-motion";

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

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-blue-400 text-md mb-2"
          >
            Hi, I am
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold text-white mb-2"
          >
            Nur Hasan Rakib
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-400 mb-6 h-6 tracking-wider"
          >
            {currentText}
            <span className="ml-1 animate-pulse">|</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-sm mb-8 max-w-md"
          >
            Passionate about crafting exceptional digital experiences through clean code and innovative solutions.
          </motion.p>

          {/* BUTTON */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex gap-4 mb-8"
          >
            <Link
              href="/my-professional-cv.pdf"
              download
              className="bg-blue-600/80 hover:bg-blue-700/50 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition hover:scale-105 active:scale-95"
            >
              <MdOutlineFileDownload />
              Download Resume
            </Link>
          </motion.div>

          {/* SOCIAL ICONS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 mt-6"
          >
            {[FaGithub, FaLinkedin, FaFacebook, FaInstagram].map((Icon, i) => (
              <motion.a
                key={i}
                whileHover={{ scale: 1.2, y: -3 }}
                href="#"
                className="text-gray-400 hover:text-blue-400 text-2xl transition"
              >
                <Icon />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-1 md:order-2 flex justify-center items-center"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-70 h-70 md:w-[320px] md:h-80"
          >
            
            {/* glow background */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-800 via-violet-800 to-blue-800 rotate-6 rounded-2xl blur-sm opacity-70" />

            {/* image */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden">
              <Image
                src="/profilepic.jpeg"
                alt="Profile"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}