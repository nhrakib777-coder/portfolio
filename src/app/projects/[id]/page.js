"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import projects from "@/data/projects.json";
import { notFound } from "next/navigation";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowLeft,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function ProjectDetails({ params }) {
  const resolvedParams = React.use(params);
  const id = resolvedParams.id;

  const project = projects.find((p) => p.id === Number(id));

  if (!project) notFound();

  const GITHUB_PASSWORD = "rakib2025";

  const handleGithubAccess = () => {
    const input = prompt("🔒 Enter password to access GitHub repository:");
    if (input === GITHUB_PASSWORD) {
      window.open(project.githubLink, "_blank");
    } else {
      alert("❌ Wrong password! Access denied.");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 bg-bg-primary text-white">
      <div className="max-w-5xl mx-auto">

        {/* BACK BUTTON */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition mb-8 group"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition" />
            Back to Projects
          </Link>
        </motion.div>

        {/* CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-slate-800/80 backdrop-blur-lg rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
        >

          {/* HERO IMAGE */}
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative h-[300px] md:h-[450px] overflow-hidden"
          >
            <Image
              src={project.image}
              alt={project.name}
              fill
              priority
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-black/30 to-transparent" />

            {/* TITLE */}
            <div className="absolute bottom-0 left-0 p-8">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold mb-3"
              >
                {project.name}
              </motion.h1>

              <div className="flex flex-wrap gap-2">
                {project.techStack.slice(0, 4).map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-400/20"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CONTENT */}
          <div className="p-6 md:p-10 space-y-12">

            {/* OVERVIEW */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-4">
                Project Overview
              </h2>

              <p className="text-gray-300 leading-relaxed text-lg">
                {project.description}
              </p>
            </motion.section>

            {/* STACK */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-semibold text-blue-400 mb-4">
                Technology Stack
              </h2>

              <div className="flex flex-wrap gap-3">
                {project.techStack.map((tech, i) => (
                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-300 text-sm"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.section>

            {/* GRID */}
            <div className="grid md:grid-cols-2 gap-6">

              <motion.div
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-[#111827] border border-white/10 rounded-2xl p-6"
              >
                <h2 className="text-xl font-semibold text-blue-400 mb-4">
                  Challenges Faced
                </h2>
                <p className="text-gray-300">
                  {project.challenges}
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-[#111827] border border-white/10 rounded-2xl p-6"
              >
                <h2 className="text-xl font-semibold text-blue-400 mb-4">
                  Future Improvements
                </h2>
                <p className="text-gray-300">
                  {project.improvements}
                </p>
              </motion.div>
            </div>

            {/* BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href={project.liveLink}
                target="_blank"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl transition hover:scale-105"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>

              <button
                onClick={handleGithubAccess}
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 px-6 py-3 rounded-xl transition hover:scale-105"
              >
                <FaGithub />
                GitHub
              </button>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}