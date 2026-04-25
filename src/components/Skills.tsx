"use client";

import { motion } from "framer-motion";

export default function Skills() {
  const categories = [
    {
      title: "Game Development",
      skills: [
        { name: "Unity", level: 75 },
        { name: "C#", level: 70 },
        { name: "Unreal Engine", level: 70 },
        { name: "C++", level: 70 },
        { name: "Blender", level: 60 }
      ]
    },
    {
      title: "Software & Web",
      skills: [
        { name: "React / Next.js", level: 60 },
        { name: "TypeScript", level: 50 },
        { name: "Python", level: 50 },
        { name: "Tailwind CSS", level: 50 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-dark border-t border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-accent">Skills</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-neon rounded-full mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {categories.map((cat, catIdx) => (
            <div key={catIdx}>
              <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
                {cat.title}
              </h3>
              <div className="space-y-6">
                {cat.skills.map((skill, idx) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-300">{skill.name}</span>
                      <span className="text-gray-500 text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-darker rounded-full overflow-hidden border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + idx * 0.1 }}
                        className="h-full bg-gradient-to-r from-accent to-neon rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
