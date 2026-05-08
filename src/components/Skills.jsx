"use client";

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaAws,
  FaFigma,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNextdotjs,
  SiExpress,
  SiDjango,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiWebpack,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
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

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: <FaReact />, link: "https://react.dev" },
        { name: "TypeScript", icon: <SiTypescript />, link: "https://www.typescriptlang.org" },
        { name: "JavaScript", icon: <SiJavascript />, link: "https://developer.mozilla.org" },
        { name: "HTML5", icon: <FaHtml5 />, link: "https://developer.mozilla.org" },
        { name: "CSS3", icon: <FaCss3Alt />, link: "https://developer.mozilla.org" },
        { name: "Tailwind", icon: <SiTailwindcss />, link: "https://tailwindcss.com" },
        { name: "Next.js", icon: <SiNextdotjs />, link: "https://nextjs.org" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs />, link: "https://nodejs.org" },
        { name: "Express", icon: <SiExpress />, link: "https://expressjs.com" },
        { name: "Django", icon: <SiDjango />, link: "https://www.djangoproject.com" },
        { name: "PostgreSQL", icon: <SiPostgresql />, link: "https://www.postgresql.org" },
        { name: "MongoDB", icon: <SiMongodb />, link: "https://www.mongodb.com" },
        { name: "MySQL", icon: <SiMysql />, link: "https://www.mysql.com" },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", icon: <FaGitAlt />, link: "https://git-scm.com" },
        { name: "GitHub", icon: <FaGithub />, link: "https://github.com" },
        { name: "Docker", icon: <FaDocker />, link: "https://www.docker.com" },
        { name: "AWS", icon: <FaAws />, link: "https://aws.amazon.com" },
        { name: "VS Code", icon: <VscVscode />, link: "https://code.visualstudio.com" },
        { name: "Webpack", icon: <SiWebpack />, link: "https://webpack.js.org" },
        { name: "Figma", icon: <FaFigma />, link: "https://www.figma.com" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-12"
        >
          Skills
        </motion.h2>

        {/* GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={card}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-[#111827] border border-gray-800 rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-blue-400 text-xl font-semibold mb-6">
                {category.title}
              </h3>

              <div className="space-y-3">
                {category.skills.map((skill, i) => (
                  <motion.a
                    key={i}
                    href={skill.link}
                    target="_blank"
                    whileHover={{ scale: 1.05, x: 4 }}
                    className="flex items-center gap-3 bg-[#1f2937] hover:bg-[#374151] transition p-3 rounded-xl"
                  >
                    <span className="text-2xl text-blue-400">
                      {skill.icon}
                    </span>

                    <span className="text-gray-200 font-medium">
                      {skill.name}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}