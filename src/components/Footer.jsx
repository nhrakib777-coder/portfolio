"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaGithub, FaLinkedin, FaFacebook, FaInstagram
} from "react-icons/fa";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function Footer() {
  return (
    <footer className="py-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4">

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-8 mb-8"
        >

          {/* BRAND */}
          <motion.div variants={item}>
            <Link href="/" className="text-blue-500 font-semibold tracking-widest">
              COD<span className="text-purple-400 font-bold text-2xl">i</span>FY
            </Link>

            <p className="text-gray-400 text-xs mt-2 leading-relaxed">
              Full Stack Web Developer passionate about creating beautiful and functional web applications.
            </p>
            <p className="text-gray-400 text-xs mt-2 leading-relaxed">Huai&apos;an, Jiangsu, China</p>
          </motion.div>

          {/* LINKS */}
          <motion.div variants={item}>
            <h4 className="font-semibold mb-3 text-sm">Quick Links</h4>

            <ul className="text-gray-400 text-xs space-y-2">
              {["about", "skills", "certificates", "projects", "contact"].map((link, i) => (
                <motion.li
                  key={i}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <a href={`#${link}`} className="hover:text-white transition">
                    {link.charAt(0).toUpperCase() + link.slice(1)}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* SOCIAL */}
          <motion.div variants={item}>
            <h4 className="font-semibold mb-3 text-sm">Connect With Me</h4>

            <div className="flex gap-4">
              {[
                { icon: <FaGithub />, link: "https://github.com/nhrakib777-coder" },
                { icon: <FaLinkedin />, link: "https://linkedin.com/in/nrakib" },
                { icon: <FaFacebook />, link: "https://facebook.com" },
                { icon: <FaInstagram />, link: "https://instagram.com" },
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.link}
                  target="_blank"
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-blue-400 text-2xl transition"
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>

            <p className="text-gray-400 text-xs mt-3">
              rakibnh93@gmail.com
            </p>
          </motion.div>

        </motion.div>

        {/* BOTTOM */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center text-gray-500 text-xs pt-6 border-t border-gray-800"
        >
          © 2026 Nur Hasan Rakib. All rights reserved.
        </motion.div>

      </div>
    </footer>
  );
}