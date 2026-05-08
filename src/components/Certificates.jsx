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
      desc: "Complete full-stack curriculum including responsive web design, algorithms, frontend libraries, and APIs."
    },
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "October 2023",
      desc: "Advanced JavaScript concepts, ES6, functional programming, and algorithmic thinking."
    },
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "September 2023",
      desc: "Foundational understanding of AWS Cloud services, architecture, security, and pricing."
    },
    {
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "August 2023",
      desc: "Modern responsive web design principles, CSS Grid, Flexbox, and accessibility best practices."
    },
    {
      title: "React - The Complete Guide",
      issuer: "Udemy",
      date: "July 2023",
      desc: "In-depth React training covering hooks, context, Redux, routing, and advanced patterns."
    }
  ];

  return (
    <section id="certificates" className="py-20 bg-primary/20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-12">Certificates</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <div key={idx} className="card">
              <div className="flex items-start gap-3">
                <div className="text-blue-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{cert.title}</h4>
                  <p className="text-gray-400 text-xs">{cert.issuer}</p>
                  <p className="text-gray-500 text-xs mt-2">{cert.desc}</p>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-gray-500 text-xs">{cert.date}</span>
                    <button className="text-blue-400 text-xs flex items-center gap-1">
                      View <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}