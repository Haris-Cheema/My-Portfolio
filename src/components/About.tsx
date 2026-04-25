"use client";

import { motion } from "framer-motion";
import { Terminal, Gamepad2, Code2 } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Gamepad2 className="text-accent" size={32} />,
      title: "Game Development",
      desc: "Creating engaging mechanics and immersive worlds using modern engines."
    },
    {
      icon: <Code2 className="text-neon" size={32} />,
      title: "Software Engineering",
      desc: "Writing clean, scalable, and optimized code for complex systems."
    },
    {
      icon: <Terminal className="text-blue-400" size={32} />,
      title: "Problem Solving",
      desc: "Tackling difficult architectural challenges with efficient algorithms."
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-darker/50 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="text-accent">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-neon rounded-full mb-8" />
          <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">
            I am currently a Software Engineering student with a deep passion for game development. 
            My journey started with building simple 2D games, and I have since expanded my skillset 
            to include 3D game engines, web development, and software architecture. I thrive at the 
            intersection of creativity and technical problem-solving.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-card border border-white/5 p-8 rounded-2xl hover:border-accent/30 hover:bg-white/[0.08] transition-all"
            >
              <div className="mb-6 bg-darker w-16 h-16 rounded-xl flex items-center justify-center border border-white/5 shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
