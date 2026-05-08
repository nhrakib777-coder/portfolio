"use client";

import Image from "next/image";
import Link from "next/link";
import projects from "@/data/projects.json";
import { FaArrowRight, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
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
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function Projects() {
  const GITHUB_PASSWORD = "rakib2025";

  const handleGithubAccess = (githubLink) => {
    const input = prompt("🔒 Enter password to access GitHub Repository:");

    if (input === GITHUB_PASSWORD) {
      window.open(githubLink, "_blank", "noopener,noreferrer");
    } else {
      alert("❌ Wrong Password! Access Denied.");
    }
  };

  return (
    <section id="projects" className="py-24 bg-bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-3">
            Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My Projects
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A collection of modern full-stack applications and creative projects.
          </p>
        </motion.div>

        {/* GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={card}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="group bg-slate-800 border border-white/10 rounded-3xl overflow-hidden shadow-xl hover:border-blue-500/30 transition-all duration-300"
            >

              {/* IMAGE WRAPPER (FIXED FLICKER) */}
              <div
                className="relative h-56 overflow-hidden"
                style={{ transform: "translateZ(0)" }}
              >
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </motion.div>

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-black/20 to-transparent pointer-events-none" />

                {/* ACTION BUTTONS */}
                <div className="absolute top-4 right-4 flex gap-2 z-10">

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleGithubAccess(project.githubLink)}
                    className="bg-black/50 backdrop-blur-md p-3 rounded-full hover:bg-blue-500 transition"
                  >
                    <FaGithub size={16} />
                  </motion.button>

                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-black/50 backdrop-blur-md p-3 rounded-full hover:bg-blue-500 transition"
                  >
                    <FaExternalLinkAlt size={16} />
                  </motion.a>

                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6">

                <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition">
                  {project.name}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* LINK */}
                <Link
                  href={`/projects/${project.id}`}
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition"
                >
                  View Details
                  <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}