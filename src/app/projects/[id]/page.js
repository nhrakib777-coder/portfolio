// app/projects/[id]/page.js
'use client';

import React from "react";
import Link from "next/link";
import Image from "next/image";
import projects from "@/data/projects.json";
import { notFound } from "next/navigation";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from "react-icons/fa";

export default function ProjectDetails({ params }) {
  // 🚀 PERFECT FIX for Next.js 15+ params Promise
  const resolvedParams = React.use(params);
  const id = resolvedParams.id;

  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    notFound();
  }

  // Your password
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
    <div className="min-h-screen pt-24 pb-16 px-4 bg-[#0f172a] text-white">
      <div className="max-w-5xl mx-auto">
        
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition mb-8 group"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition" />
          Back to Projects
        </Link>

        <div className="bg-slate-800/80 backdrop-blur-lg rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          
          <div className="relative h-[250px] md:h-[450px] overflow-hidden">
            <Image
              src={project.image}
              alt={project.name}
              fill
              priority
              className="object-cover hover:scale-105 transition duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-black/20 to-transparent" />

            <div className="absolute bottom-0 left-0 p-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-3 tracking-wide">
                {project.name}
              </h1>

              <div className="flex flex-wrap gap-2">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-blue-500/20 backdrop-blur-md text-blue-300 rounded-full text-sm border border-blue-400/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 md:p-10">

            <div className="mb-10">
              <h2 className="text-2xl font-semibold text-blue-400 mb-4">
                Project Overview
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {project.description}
              </p>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-semibold text-blue-400 mb-4">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-300 text-sm hover:bg-blue-500/20 transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <div className="bg-[#111827] border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition">
                <h2 className="text-xl font-semibold text-blue-400 mb-4">
                  Challenges Faced
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  {project.challenges}
                </p>
              </div>

              <div className="bg-[#111827] border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition">
                <h2 className="text-xl font-semibold text-blue-400 mb-4">
                  Future Improvements
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  {project.improvements}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-medium transition duration-300 hover:scale-105 shadow-lg"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>

              <button
                onClick={handleGithubAccess}
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 px-6 py-3 rounded-xl font-medium hover:bg-white/10 transition duration-300 hover:scale-105"
              >
                <FaGithub />
                GitHub Repository
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}