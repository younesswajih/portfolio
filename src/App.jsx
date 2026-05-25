import { motion } from "framer-motion";
import {
  Code,
  Mail,
  Phone,
  ArrowRight
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#071018] text-white overflow-hidden">

      {/* BACKGROUND BLUR */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-6xl md:text-7xl font-extrabold tracking-tight"
        >
          Youness Wajih
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-cyan-400 text-xl"
        >
          Frontend Developer — React.js
        </motion.p>

        <p className="max-w-2xl mt-6 text-gray-400 leading-8">
          I build clean, modern and high-performance web interfaces
          using React, Tailwind CSS and modern JavaScript.
        </p>

        <div className="mt-8 flex flex-col md:flex-row gap-4 text-gray-400 text-sm items-center">

          <span className="flex items-center gap-2">
            <Phone size={16} />
            0773708113
          </span>

          <span className="flex items-center gap-2">
            <Mail size={16} />
            younesswajih36@gmail.com
          </span>

          <span className="flex items-center gap-2">
            <code size={16} />
            github.com/younesswajih
          </span>

        </div>

        <div className="flex gap-4 mt-10">

          <button className="px-7 py-3 bg-cyan-500 hover:bg-cyan-400 transition rounded-2xl font-semibold flex items-center gap-2">
            Download CV
            <ArrowRight size={18} />
          </button>

          <button className="px-7 py-3 border border-white/10 bg-white/5 hover:bg-white/10 transition rounded-2xl">
            Contact Me
          </button>

        </div>

      </section>

      {/* ABOUT */}
      <section className="max-w-5xl mx-auto px-6 py-24">

        <h2 className="text-3xl font-bold text-cyan-400 mb-6">
          About Me
        </h2>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">

          <p className="text-gray-300 leading-8 text-lg">
            Frontend Developer focused on creating responsive,
            scalable and visually modern web applications.
            Passionate about clean UI, reusable components
            and smooth user experiences.
          </p>

        </div>

      </section>

      {/* SKILLS */}
      <section className="max-w-5xl mx-auto px-6 py-24">

        <h2 className="text-3xl font-bold text-cyan-400 mb-10">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-5">

          {[
            "React.js",
            "JavaScript ES6+",
            "Tailwind CSS",
            "Redux Toolkit",
            "API Integration",
            "Git & GitHub",
          ].map((skill) => (

            <motion.div
              whileHover={{ scale: 1.05 }}
              key={skill}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center gap-4 hover:border-cyan-400 transition"
            >
              <Code className="text-cyan-400" />
              <span className="text-gray-200">
                {skill}
              </span>
            </motion.div>

          ))}

        </div>

      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto px-6 py-24">

        <h2 className="text-3xl font-bold text-cyan-400 mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            {
              title: "Task Manager",
              desc: "CRUD application with LocalStorage support."
            },
            {
              title: "E-commerce UI",
              desc: "Modern shopping interface with API integration."
            },
            {
              title: "Admin Dashboard",
              desc: "Authentication system with Redux Toolkit."
            },
          ].map((project) => (

            <motion.div
              whileHover={{ y: -10 }}
              key={project.title}
              className="bg-white/5 border border-white/10 rounded-3xl p-7 hover:border-cyan-400 transition"
            >

              <div className="h-40 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 mb-6"></div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {project.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* CONTACT */}
      <section className="py-24 px-6 border-t border-white/10 text-center">

        <h2 className="text-4xl font-bold text-cyan-400 mb-5">
          Contact
        </h2>

        <p className="text-gray-400 mb-8 text-lg">
          Let’s work together on something meaningful.
        </p>

        <div className="flex justify-center gap-5 flex-wrap">

          <a
            href="mailto:younesswajih36@gmail.com"
            className="px-7 py-3 bg-cyan-500 hover:bg-cyan-400 transition rounded-2xl font-medium"
          >
            Email Me
          </a>

          <a
            href="https://github.com/younesswajih"
            target="_blank"
            className="px-7 py-3 border border-white/10 bg-white/5 hover:bg-white/10 transition rounded-2xl"
          >
            GitHub
          </a>

        </div>

      </section>

    </div>
  );
}