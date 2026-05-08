'use client';

import Image from "next/image";
import Link from "next/link";
import projects from "@/data/projects.json";
import { FaArrowRight, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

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
    <section
      id="projects"
      className="py-24 bg-[#0f172a] text-white"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-3">
            Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My Projects
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A collection of modern full-stack applications and
            creative projects built with powerful technologies
            and clean user experiences.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-slate-800 border border-white/10 rounded-3xl overflow-hidden shadow-xl transition-colors duration-300 hover:border-blue-500/30"
            >

              {/* Image */}
              <div className="relative h-56 overflow-hidden">

                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-black/20 to-transparent" />

                {/* Buttons */}
                <div className="absolute top-4 right-4 flex gap-2 z-10">

                  {/* GitHub */}
                  <button
                    type="button"
                    onClick={() => handleGithubAccess(project.githubLink)}
                    className="bg-black/50 backdrop-blur-md p-3 rounded-full hover:bg-blue-500 transition-all duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
                  >
                    <FaGithub size={16} />
                  </button>

                  {/* Live Demo */}
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-black/50 backdrop-blur-md p-3 rounded-full hover:bg-blue-500 transition-all duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100"
                  >
                    <FaExternalLinkAlt size={16} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">

                <h3 className="text-2xl font-bold mb-3 transition-colors duration-300 group-hover:text-blue-400">
                  {project.name}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-5 line-clamp-3">
                  {project.description}
                </p>

                {/* Stack */}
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

                {/* Button */}
                <Link
                  href={`/projects/${project.id}`}
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition duration-300"
                >
                  View Details
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}