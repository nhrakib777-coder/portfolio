import Image from 'next/image';
import Link from 'next/link';
import { LuGithub } from "react-icons/lu";

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      desc: "A full-featured e-commerce platform with product management, shopping cart, payment integration, and admin dashboard. Built with modern technologies for optimal performance.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://picsum.photos/id/1/600/400"
    },
    {
      title: "Task Management App",
      desc: "Collaborative task management application with real-time updates, team collaboration features, kanban boards, and comprehensive analytics dashboard.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
      image: "https://picsum.photos/id/20/600/400"
    },
    {
      title: "Social Media Dashboard",
      desc: "Advanced analytics dashboard for social media metrics featuring data visualization, custom reports, trend analysis, and seamless API integrations with major platforms.",
      tech: ["React", "D3.js", "Express", "REST API"],
      image: "https://picsum.photos/id/3/600/400"
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-12">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="card overflow-hidden">
              <div className="relative h-40 mb-4 rounded overflow-hidden">
                <Image
                  src={project.image}
                  fill
                  className="object-cover"
                  alt={project.title}
                />
              </div>
              <h4 className="font-semibold mb-2">{project.title}</h4>
              <p className="text-gray-400 text-xs mb-4">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">{t}</span>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="text-gray-400 text-xs flex items-center gap-1 hover:text-white">
                  <LuGithub size={16} />
                  Code
                </button>
                <button className="accent-btn text-xs flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}