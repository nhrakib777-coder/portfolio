"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "service_l0dj2n2",
        "template_nb695r9",
        form.current,
        "wNhAMYzR8HmStgnNX"
      )
      .then(
        () => {
          toast.success("Message sent successfully!");

          form.current.reset();
          setLoading(false);
        },
        (error) => {
          console.log(error.text);

          toast.error("Failed to send message!");

          setLoading(false);
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-24 bg-secondary/20 text-white"
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-3">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In Touch
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Have a project idea or collaboration opportunity?
            Feel free to connect with me.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Left Side */}
          <div className="bg-slate-800/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-xl">

            <h3 className="text-2xl font-bold mb-4">
              Let&apos;s Connect
            </h3>

            <p className="text-gray-400 leading-relaxed mb-8">
              I&apos;m always open to discussing projects,
              freelance opportunities, and collaborations.
            </p>

            <div className="space-y-5">

              {/* Email */}
              <a
                href="mailto:rakibnh93@gmail.com"
                className="flex items-center gap-4 bg-[#111827] hover:bg-bg-card border border-white/10 transition duration-300 rounded-2xl p-4 group"
              >
                <div className="bg-blue-500/20 text-blue-400 p-3 rounded-xl">
                  <FaEnvelope size={20} />
                </div>

                <div>
                  <p className="text-sm text-gray-400">
                    Email
                  </p>

                  <p className="group-hover:text-blue-400 transition">
                    rakibnh93@gmail.com
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/nrakib"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#111827] hover:bg-bg-card border border-white/10 transition duration-300 rounded-2xl p-4 group"
              >
                <div className="bg-blue-500/20 text-blue-400 p-3 rounded-xl">
                  <FaLinkedin size={20} />
                </div>

                <div>
                  <p className="text-sm text-gray-400">
                    LinkedIn
                  </p>

                  <p className="group-hover:text-blue-400 transition">
                    linkedin.com/in/nrakib
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/nhrakib777-coder"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#111827] hover:bg-bg-card border border-white/10 transition duration-300 rounded-2xl p-4 group"
              >
                <div className="bg-blue-500/20 text-blue-400 p-3 rounded-xl">
                  <FaGithub size={20} />
                </div>

                <div>
                  <p className="text-sm text-gray-400">
                    GitHub
                  </p>

                  <p className="group-hover:text-blue-400 transition">
                    github.com/nhrakib777-coder
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="bg-slate-800/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-xl">

            <h3 className="text-2xl font-bold mb-6">
              Send Message
            </h3>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-5"
            >

              {/* Name */}
              <div>
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  required
                  className="w-full bg-[#111827] border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition duration-300 rounded-2xl px-5 py-4 text-gray-300"
                />
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="user_email"
                  placeholder="Your Email"
                  required
                  className="w-full bg-[#111827] border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition duration-300 rounded-2xl px-5 py-4 text-gray-300"
                />
              </div>

              {/* Message */}
              <div>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  required
                  className="w-full bg-[#111827] border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition duration-300 rounded-2xl px-5 py-4 text-gray-300 resize-none"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-70 disabled:cursor-not-allowed transition duration-300 rounded-2xl py-4 font-semibold flex items-center justify-center gap-3 hover:scale-[1.01]"
              >
                <FaPaperPlane />

                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}