"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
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

export default function Certificates() {
  const certificates = [
    {
      title: "Meta Frontend Developer",
      issuer: "Meta (Coursera)",
      date: "December 2023",
      desc: "Comprehensive program covering React, JavaScript, HTML/CSS, and modern frontend development practices."
    },
    {
      title: "Full Stack Web Development",
      issuer: "freeCodeCamp",
      date: "November 2023",
      desc: "Complete full-stack curriculum including responsive web design, APIs, and frontend libraries."
    },
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "October 2023",
      desc: "Advanced JavaScript concepts, ES6, and algorithmic thinking."
    },
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "September 2023",
      desc: "Foundational understanding of AWS Cloud services and architecture."
    },
    {
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "August 2023",
      desc: "Modern responsive design using Flexbox, Grid, and accessibility principles."
    },
    {
      title: "React - The Complete Guide",
      issuer: "Udemy",
      date: "July 2023",
      desc: "Deep dive into React, hooks, routing, and advanced patterns."
    }
  ];

  return (
    <section id="certificates" className="py-20 bg-primary/20">
      <div className="max-w-7xl mx-auto px-4">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl font-bold text-center mb-12"
        >
          Certificates
        </motion.h2>

        {/* GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {certificates.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={card}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              className="card cursor-pointer transition-all duration-300"
            >
              <div className="flex items-start gap-3">

                {/* ICON */}
                <div className="text-blue-400 mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>

                {/* CONTENT */}
                <div className="flex-1">
                  <h4 className="font-semibold text-sm text-white">
                    {cert.title}
                  </h4>

                  <p className="text-gray-400 text-xs">
                    {cert.issuer}
                  </p>

                  <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                    {cert.desc}
                  </p>

                  <div className="flex justify-between items-center mt-3">
                    <span className="text-gray-500 text-xs">
                      {cert.date}
                    </span>

                    <button className="text-blue-400 text-xs flex items-center gap-1 hover:gap-2 transition-all">
                      View
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </button>
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}