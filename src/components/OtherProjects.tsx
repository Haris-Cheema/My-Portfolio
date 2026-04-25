"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

export default function OtherProjects() {
  const projects = [
    { title: "FBL Industries System", desc: "A full Fledge Factory Management system", tech: ["Next.js", "Tailwind CSS","Postgress SQL"], github: "https://github.com/Haris-Cheema/FBI-Industries-Limited", link: "https://github.com/Haris-Cheema/FBI-Industries-Limited" },
    { title: "Payroll Management System", desc: "Pyroll Management System", tech: ["C#", "SQL"], github: "https://github.com/Haris-Cheema/Payroll-Management", link: "https://github.com/Haris-Cheema/Payroll-Management" },
    { title: "PropertyX", desc: "Web Based App for property buying and selling", tech: ["Next.js", "Tailwind CSS"], github: "https://github.com/Haris-Cheema/PopertyX", link: "https://github.com/Haris-Cheema/PopertyX" },
    { title: "NavBot", desc: "NTU Based Navigation app with weather updates and Bot", tech: ["Python"], github: "https://github.com/Haris-Cheema/NavBot", link: "https://github.com/Haris-Cheema/NavBot" }
  ];

  return (
    <section id="projects" className="py-24 relative bg-darker border-t border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Other <span className="text-accent">Projects</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-neon rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-card p-6 rounded-2xl border border-white/5 hover:border-accent/40 transition-colors group flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-lg bg-dark flex items-center justify-center border border-white/5">
                  <span className="text-neon font-bold text-xl">{proj.title.charAt(0)}</span>
                </div>
                <div className="flex gap-3 text-gray-400">
                  {proj.github && (
                    <a href={proj.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                      <GithubIcon size={20} />
                    </a>
                  )}
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors">{proj.title}</h3>
              <p className="text-gray-400 text-sm flex-grow mb-6">{proj.desc}</p>
              <div className="flex gap-2 flex-wrap mt-auto">
                {proj.tech.map(t => (
                  <span key={t} className="text-xs text-gray-500">#{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
