export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-12">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="card">
            <h3 className="font-semibold mb-4">Let&apos;s Connect</h3>
            <p className="text-gray-400 text-sm mb-6">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-300 text-sm">
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                your.email@example.com
              </div>
              <div className="flex items-center gap-3 text-gray-300 text-sm">
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                linkedin.com/in/yourprofile
              </div>
              <div className="flex items-center gap-3 text-gray-300 text-sm">
                <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                github.com/yourprofile
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card">
            <form className="space-y-4">
              <div>
                <input type="text" placeholder="Your Name" className="w-full bg-bg-card p-3 rounded text-sm text-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <input type="email" placeholder="Your Email" className="w-full bg-bg-card p-3 rounded text-sm text-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <textarea placeholder="Your Message" rows="4" className="w-full bg-bg-card p-3 rounded text-sm text-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"></textarea>
              </div>
              <button type="submit" className="accent-btn w-full">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}