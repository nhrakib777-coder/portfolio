import Link from 'next/link';
import {
  FaGithub, FaLinkedin, FaFacebook, FaInstagram
} from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="py-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link href="/" className="text-blue-500 font-semibold tracking-widest">
              COD<span className='text-purple-400 font-bold text-2xl'>i</span>FY
            </Link>
            <p className="text-gray-400 text-xs">Full Stack Web Developer passionate about creating beautiful and functional web applications.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">Quick Links</h4>
            <ul className="text-gray-400 text-xs space-y-2">
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#skills" className="hover:text-white">Skills</a></li>
              <li><a href="#certificates" className="hover:text-white">Certificates</a></li>
              <li><a href="#projects" className="hover:text-white">Projects</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">Connect With Me</h4>
            <div className="flex gap-4 ">
              <Link
                href="https://github.com/nhrakib777-coder"
                target="_blank"
                className="text-gray-400 hover:text-blue-400 text-2xl transition"
              >
                <FaGithub />
              </Link>
              <Link
                href="https://www.linkedin.com/in/nrakib/"
                target="_blank"
                className="text-gray-400 hover:text-blue-400 text-2xl transition"
              >
                <FaLinkedin />
              </Link>
              <Link
                href="https://www.facebook.com/nhrakib0/"
                target="_blank"
                className="text-gray-400 hover:text-blue-400 text-2xl transition"
              >
                <FaFacebook />
              </Link>
              <Link
                href="https://www.instagram.com/peradoxical.here?igsh=aDJudjl6ZHV3aTZ3"
                target="_blank"
                className="text-gray-400 hover:text-blue-400 text-2xl transition"
              >
                <FaInstagram />
              </Link>
            </div>
            <p className="text-gray-400 text-xs mt-3">rakibnh93@gmail.com</p>
          </div>
        </div>
        <div className="text-center text-gray-500 text-xs pt-6 border-t border-gray-800">
          © 2026 Nur Hasan Rakib. All rights reserved.
        </div>
      </div>
    </footer>
  );
}