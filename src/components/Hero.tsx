"use client";

import { motion } from "framer-motion";
import { Download, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen flex items-center pt-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl lg:max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-block px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium text-sm mb-6"
          >
            Software Engineering Student
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 mt-4">
            Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-neon">Immersive</span> <br className="hidden md:block" />
            Game Experiences.
          </h1>

          <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
            I'm a developer passionate about game development, interactive media, and crafting clean, optimized software solutions.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#games"
              className="px-8 py-4 rounded-lg bg-accent text-white font-semibold hover:bg-accent-hover transition-all flex items-center gap-2 group shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
            >
              View Projects
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/cv.pdf"
              download
              className="px-8 py-4 rounded-lg bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Download size={20} />
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Right Side Photo & Name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center gap-6 mt-12 md:mt-0"
        >
          <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full p-1.5 bg-gradient-to-tr from-accent to-neon shadow-[0_0_40px_rgba(139,92,246,0.3)]">
            <div className="w-full h-full rounded-full overflow-hidden relative bg-darker border-4 border-darker">
              <Image
                src="/profile_pic.jpg"
                alt="Profile Photo"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Muhammad Haris Cheema</h2>
            <p className="text-accent font-medium text-sm tracking-wide uppercase">Software Engineer  </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
