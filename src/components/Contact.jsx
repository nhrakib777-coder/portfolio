"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    emailjs
      .sendForm(
        "service_l0dj2n2",
        "template_nb695r9",
        form.current,
        "wNhAMYzR8HmStgnNX"
      )
      .then(() => {
        toast.success("Message sent successfully 🚀");
        form.current.reset();
      })
      .catch((error) => {
        console.log(error.text);
        toast.error("Failed to send message ❌");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section id="contact" className="py-24 bg-secondary/20 text-white">
      <div className="max-w-6xl mx-auto px-4">

        {/* HEADER */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-3">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In Touch
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Have a project idea or collaboration opportunity? Feel free to connect with me.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="bg-slate-800/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-4">
              Let&apos;s Connect
            </h3>

            <p className="text-gray-400 leading-relaxed mb-8">
              I&apos;m always open to discussing projects, freelance opportunities, and collaborations.
            </p>

            <div className="space-y-5">

              {[
                {
                  icon: <FaEnvelope />,
                  label: "Email",
                  value: "rakibnh93@gmail.com",
                  link: "mailto:rakibnh93@gmail.com",
                },
                {
                  icon: <FaLinkedin />,
                  label: "LinkedIn",
                  value: "linkedin.com/in/nrakib",
                  link: "https://linkedin.com/in/nrakib",
                },
                {
                  icon: <FaGithub />,
                  label: "GitHub",
                  value: "github.com/nhrakib777-coder",
                  link: "https://github.com/nhrakib777-coder",
                },
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.link}
                  target="_blank"
                  whileHover={{ scale: 1.03, y: -3 }}
                  className="flex items-center gap-4 bg-[#111827] hover:bg-bg-card border border-white/10 transition rounded-2xl p-4"
                >
                  <div className="bg-blue-500/20 text-blue-400 p-3 rounded-xl">
                    {item.icon}
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">{item.label}</p>
                    <p>{item.value}</p>
                  </div>
                </motion.a>
              ))}

            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="bg-slate-800/80 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-6">
              Send Message
            </h3>

            <form ref={form} onSubmit={sendEmail} className="space-y-5">

              {["user_name", "user_email"].map((name, i) => (
                <motion.input
                  key={i}
                  whileFocus={{ scale: 1.02 }}
                  type={name === "user_email" ? "email" : "text"}
                  name={name}
                  placeholder={name === "user_email" ? "Your Email" : "Your Name"}
                  required
                  className="w-full bg-[#111827] border border-white/10 focus:border-blue-500 outline-none rounded-2xl px-5 py-4 transition"
                />
              ))}

              <motion.textarea
                whileFocus={{ scale: 1.02 }}
                name="message"
                rows="5"
                placeholder="Your Message"
                required
                className="w-full bg-[#111827] border border-white/10 focus:border-blue-500 outline-none rounded-2xl px-5 py-4 resize-none transition"
              />

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.03 }}
                whileTap={{ scale: loading ? 1 : 0.97 }}
                className={`w-full flex items-center justify-center gap-3 rounded-2xl py-4 font-semibold transition ${
                  loading
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-500"
                }`}
              >
                <FaPaperPlane />
                {loading ? "Sending..." : "Send Message"}
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}