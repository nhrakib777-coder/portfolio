"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, x: -40, filter: "blur(6px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function Education() {
  const education = [
    {
      degree: "Diploma in Computer Application Technology",
      institution: "Jiangsu Vocational College of Electronics and Information",
      year: "2023 - 2026",
      description:
        "CGPA: 3.5/4.0 | Focus on Software Engineering and Web Development",
    },
    {
      degree: "Senior Secondary Education",
      institution: "Tamirul Millah Kamil Madrasah Dhaka",
      year: "2020 - 2021",
      description: "Science Stream with Computer Science",
    },
  ];

  return (
    <section id="education" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Education
          </h2>

          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full" />
        </motion.div>

        {/* TIMELINE */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          {education.map((edu, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ scale: 1.02, y: -4 }}
              className="relative pl-8 pb-10 border-l-2 border-blue-500 last:border-l-0"
            >
              {/* DOT */}
              <span className="absolute left-0 top-2 w-4 h-4 bg-blue-500 rounded-full -translate-x-1/2 shadow-lg" />

              {/* CARD */}
              <div className="bg-slate-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-semibold text-white">
                  {edu.degree}
                </h3>

                <p className="text-blue-400 font-medium">
                  {edu.institution}
                </p>

                <p className="text-gray-300 text-sm mb-2">
                  {edu.year}
                </p>

                <p className="text-gray-300 leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}