"use client";

import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      role: "Software Engineering Student",
      company: "University of Technology",
      year: "2023 - Present",
      desc: "Focusing on low-level programming, data structures, and game architecture. Active member of the Game Dev Club."
    },
    {
      role: "Freelance Game Developer",
      company: "Self-Employed",
      year: "2024 - Present",
      desc: "Developing 2D and 3D prototypes, participating in Game Jams (GMTK, Ludum Dare), and creating custom scripts for clients."
    },
    {
      role: "Frontend Developer Intern",
      company: "Tech Start-Up",
      year: "Summer 2024",
      desc: "Built scalable UI components using React and Tailwind CSS, improving overall website performance."
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-darker border-t border-white/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience & <span className="text-accent">Education</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-neon rounded-full mx-auto" />
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-darker group-hover:border-accent text-accent shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors z-10">
                <div className="w-3 h-3 bg-accent rounded-full" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card border border-white/5 hover:border-accent/40 p-6 rounded-2xl transition-all">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2">
                  <h3 className="font-bold text-xl text-white">{exp.role}</h3>
                  <span className="text-neon text-sm font-mono">{exp.year}</span>
                </div>
                <div className="text-accent font-medium mb-4">{exp.company}</div>
                <p className="text-gray-400">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
