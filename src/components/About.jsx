export default function About() {
  return (
    <section id="about" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-12">About Me</h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Who I Am */}
          <div className="card">
            <h3 className="text-blue-400 text-xl font-semibold mb-4">Who I Am</h3>
            <p className="text-gray-400 text-sm mb-4">
              I am a passionate Frontend Developer with solid full-stack knowledge, skilled in building modern, responsive, and visually stunning websites and web applications. I have hands-on experience working with HTML5, CSS3, Tailwind CSS, and JavaScript to create clean, interactive, and mobile-friendly user interfaces.
              <br />
              I specialize in frontend frameworks like React.js and Next.js, allowing me to develop fast, scalable, and SEO-friendly web projects. Besides frontend, I have practical knowledge of backend technologies including Express.js and MongoDB, which helps me understand complete web application architecture.
            </p>
            <p className="text-gray-400 text-sm">
              I am also experienced working with powerful tools and platforms such as DaisyUI, Firebase, and AWS, along with other modern development utilities to streamline workflow, implement authentication, manage databases, and deploy projects live on the internet.
              <br />
              I love learning new technologies, writing clean code, and transforming creative designs into fully functional real-world websites. I am always ready to take on new projects, collaborate with teams, and grow as a professional developer.
            </p>
          </div>

          {/* What I Do */}
          <div className="card">
            <h3 className="text-blue-400 text-xl font-semibold mb-4">What I Do</h3>
            
              <ul className="text-gray-400 text-md space-y-4">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">▸</span>
                Build responsive & modern UI using HTML5, CSS3, JavaScript, and Tailwind CSS
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">▸</span>
                Develop dynamic web apps with React.js and Next.js for performance & SEO
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">▸</span>
                Create clean, maintainable, and reusable code for scalable projects
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">▸</span>
                Design beautiful UIs with DaisyUI and component-based libraries
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">▸</span>
                Integrate backend services using Express.js, MongoDB, Firebase & AWS
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">▸</span>
                Deploy full-stack projects live on the web with modern hosting platforms
              </li>
            </ul>
            
          </div>
        </div>
       
      </div>
    </section>
  );
}