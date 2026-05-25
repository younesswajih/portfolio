import { motion } from "framer-motion";
import { Code, Mail, Phone, } from "lucide-react";
import { Code as Github } from "lucide-react";
export default function App() {
  return (
    <div className="min-h-screen bg-[#0b1f2a] text-white">

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold"
        >
          Youness Wajih
        </motion.h1>

        <p className="text-gray-400 mt-4 text-lg">
          Frontend Developer — React.js
        </p>

        <div className="mt-6 flex flex-col md:flex-row gap-4 text-gray-400 text-sm items-center">
          <span className="flex items-center gap-2">
            <Phone size={16} /> 0773708113
          </span>
          <span className="flex items-center gap-2">
            <Mail size={16} /> younesswajih36@gmail.com
          </span>
          <span className="flex items-center gap-2">
            <Github size={16} /> github.com/younesswajih
          </span>
        </div>

        <button className="mt-8 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-xl text-white font-medium">
          Download CV
        </button>

      </section>

      {/* ABOUT */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold mb-4 text-cyan-400">
          About
        </h2>

        <p className="text-gray-400 leading-7">
          Frontend Developer focused on building clean, responsive and performant
          web applications using React, Tailwind CSS and modern JavaScript.
          I care about UI structure, reusable components and user experience.
        </p>
      </section>

      {/* SKILLS */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold mb-8 text-cyan-400">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            "React.js",
            "JavaScript ES6+",
            "Tailwind CSS",
            "Redux Toolkit",
            "API Integration",
            "Git & GitHub"
          ].map((skill) => (
            <div
              key={skill}
              className="border border-white/10 bg-white/5 p-5 rounded-lg flex items-center gap-3"
            >
              <Code size={18} className="text-cyan-400" />
              <span className="text-gray-300">{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold mb-8 text-cyan-400">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          {[
            { title: "Task Manager", desc: "CRUD + LocalStorage" },
            { title: "E-commerce UI", desc: "Cart + API integration" },
            { title: "Admin Dashboard", desc: "Auth + Redux Toolkit" }
          ].map((p) => (
            <div
              key={p.title}
              className="border border-white/10 bg-white/5 p-5 rounded-lg"
            >
              <h3 className="text-cyan-400 font-medium mb-2">
                {p.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {p.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* CONTACT */}
      <section className="text-center py-20 px-6 border-t border-white/10">
        <h2 className="text-2xl font-semibold text-cyan-400 mb-4">
          Contact
        </h2>

        <p className="text-gray-400 mb-6">
          Let’s work together on something meaningful.
        </p>

        <div className="flex justify-center gap-4">
          <a className="px-5 py-2 bg-cyan-500 rounded-lg text-white">
            Email
          </a>
          <a className="px-5 py-2 border border-white/20 rounded-lg text-gray-300">
            GitHub
          </a>
        </div>
      </section>

    </div>
  );
}