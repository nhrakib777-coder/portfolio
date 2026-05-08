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

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        {
          name: "React",
          icon: <FaReact className="text-cyan-400" />,
          link: "https://react.dev",
        },
        {
          name: "TypeScript",
          icon: <SiTypescript className="text-blue-500" />,
          link: "https://www.typescriptlang.org",
        },
        {
          name: "JavaScript",
          icon: <SiJavascript className="text-yellow-400" />,
          link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        },
        {
          name: "HTML5",
          icon: <FaHtml5 className="text-orange-500" />,
          link: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        },
        {
          name: "CSS3",
          icon: <FaCss3Alt className="text-blue-400" />,
          link: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss className="text-sky-400" />,
          link: "https://tailwindcss.com",
        },
        {
          name: "Next.js",
          icon: <SiNextdotjs className="text-white" />,
          link: "https://nextjs.org",
        },
      ],
    },

    {
      title: "Backend",
      skills: [
        {
          name: "Node.js",
          icon: <FaNodeJs className="text-green-500" />,
          link: "https://nodejs.org",
        },
        {
          name: "Express",
          icon: <SiExpress className="text-gray-300" />,
          link: "https://expressjs.com",
        },
        {
          name: "Python",
          icon: <span className="text-yellow-400">🐍</span>,
          link: "https://www.python.org",
        },
        {
          name: "Django",
          icon: <SiDjango className="text-green-400" />,
          link: "https://www.djangoproject.com",
        },
        {
          name: "PostgreSQL",
          icon: <SiPostgresql className="text-blue-400" />,
          link: "https://www.postgresql.org",
        },
        {
          name: "MongoDB",
          icon: <SiMongodb className="text-green-500" />,
          link: "https://www.mongodb.com",
        },
        {
          name: "MySQL",
          icon: <SiMysql className="text-blue-500" />,
          link: "https://www.mysql.com",
        },
      ],
    },

    {
      title: "Tools & Others",
      skills: [
        {
          name: "Git",
          icon: <FaGitAlt className="text-orange-500" />,
          link: "https://git-scm.com",
        },
        {
          name: "GitHub",
          icon: <FaGithub className="text-white" />,
          link: "https://github.com",
        },
        {
          name: "Docker",
          icon: <FaDocker className="text-blue-400" />,
          link: "https://www.docker.com",
        },
        {
          name: "AWS",
          icon: <FaAws className="text-orange-400" />,
          link: "https://aws.amazon.com",
        },
        {
          name: "VS Code",
          icon: <VscVscode className="text-blue-500" />,
          link: "https://code.visualstudio.com",
        },
        {
          name: "Webpack",
          icon: <SiWebpack className="text-sky-400" />,
          link: "https://webpack.js.org",
        },
        {
          name: "Figma",
          icon: <FaFigma className="text-pink-500" />,
          link: "https://www.figma.com",
        },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="bg-[#111827] border border-gray-800 rounded-2xl p-6 shadow-lg"
            >
              <h3 className="text-blue-400 text-xl font-semibold mb-6">
                {category.title}
              </h3>

              <div className="space-y-3">
                {category.skills.map((skill, i) => (
                  <a
                    key={i}
                    href={skill.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-[#1f2937] hover:bg-[#374151] transition duration-300 p-3 rounded-xl hover:scale-105"
                  >
                    <span className="text-2xl">
                      {skill.icon}
                    </span>

                    <span className="text-gray-200 font-medium">
                      {skill.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}