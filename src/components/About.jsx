"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function About() {
  return (
    <section id="about" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4">

        {/* TITLE */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="text-2xl font-bold text-center mb-12"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">

          {/* WHO I AM */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="card"
          >
            <h3 className="text-blue-400 text-xl font-semibold mb-4">
              Who I Am
            </h3>

            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              I am a passionate Frontend Developer with solid full-stack knowledge...
            </p>

            <p className="text-gray-400 text-sm leading-relaxed">
              I also work with Firebase, AWS, Express, MongoDB and modern tools...
            </p>
          </motion.div>

          {/* WHAT I DO */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="card"
          >
            <h3 className="text-blue-400 text-xl font-semibold mb-4">
              What I Do
            </h3>

            <ul className="text-gray-400 space-y-4">
              {[
                "Build responsive UI with Tailwind CSS",
                "Develop React & Next.js applications",
                "Write reusable and scalable code",
                "Create modern UI with DaisyUI",
                "Integrate Firebase & MongoDB backend",
                "Deploy full-stack applications"
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.5,
                    ease: "easeOut"
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="flex gap-2"
                >
                  <span className="text-blue-400">▸</span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}