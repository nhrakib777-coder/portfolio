export default function Education() {
  const education = [
    {
      degree: 'Diploma in Computer Application Technology',
      institution: 'Jiangsu Vocational College of Electronics and Information',
      year: '2023 - 2026',
      description: 'CGPA: 3.5/4.0 | Focus on Software Engineering and Web Development',
    },
    {
      degree: 'Senior Secondary Education',
      institution: 'Tamirul Millah Kamil Madrasah Dhaka',
      year: '2020 - 2021',
      description: 'Science Stream with Computer Science',
    },
  ];

  return (
    <section id="education" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          {education.map((edu, index) => (
            <div key={index} className="relative pl-8 pb-8 border-l-2 border-blue-500 last:border-l-0">
              <div className="absolute left-0 top-0 w-4 h-4 bg-blue-500 rounded-full -translate-x-1/2"></div>
              <div className="bg-slate-800 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                <p className="text-blue-400 font-medium">{edu.institution}</p>
                <p className="text-gray-300 text-sm mb-2">{edu.year}</p>
                <p className="text-gray-300">{edu.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}