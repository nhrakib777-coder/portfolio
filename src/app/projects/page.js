import Link from 'next/link';
import Image from 'next/image';
import projects from '@/data/projects.json';
import { notFound } from 'next/navigation';

export default function ProjectDetails({ params }) {
  const project = projects.find((p) => p.id === parseInt(params.id));

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/#projects" className="text-blue-600 hover:underline mb-8 inline-block">
          ← Back to Projects
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="relative h-64 md:h-80">
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{project.name}</h1>
            
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Description</h2>
              <p className="text-gray-600">{project.description}</p>
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Challenges Faced</h2>
              <p className="text-gray-600">{project.challenges}</p>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Future Improvements</h2>
              <p className="text-gray-600">{project.improvements}</p>
            </div>

            <div className="flex gap-4">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Live Demo
              </a>
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-gray-800 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                GitHub Repository
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}