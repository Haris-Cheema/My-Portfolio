"use client";

import { motion } from "framer-motion";
import { ExternalLink, Play } from "lucide-react";
import Image from "next/image";

export default function FeaturedGames() {
  const games = [
    {
      title: "Car Racing ",
      desc: "Fast-paced cybernetic shooter built in Unity.",
      tech: ["Unity", "C#",],
      image: "/car_racing.png",
      demoUrl: "https://play.unity.com/en/games/e1587a1a-8926-48b0-b9f8-fbe16318a6e0/car-racing",
      detailsUrl: "#"
    },
    {
      title: "Knife Throwing",
      desc: "Open-world fantasy exploration with dynamic quests.",
      tech: ["Unity", "C#",],
      image: "/knife_throwing.png",
      demoUrl: "https://play.unity.com/en/games/dac18ff3-7e03-4fba-8751-87347f29985c/knife-throwing-hit",
      detailsUrl: "#"
    },
    {
      title: "Ninja Clone",
      desc: "Open-world fantasy exploration with dynamic quests.",
      tech: ["Unity", "C#",],
      image: "/ninja.png",
      demoUrl: "https://play.unity.com/en/games/f035fc55-714f-439a-820a-d909de1ba567/assignment-3",
      detailsUrl: "#"
    }, {
      title: "Save The Candy",
      desc: "Open-world fantasy exploration with dynamic quests.",
      tech: ["Unity", "C#",],
      image: "/save_the_candy.png",
      demoUrl: "https://github.com/Haris-Cheema/Save-The-Candy",
      detailsUrl: "#"
    },
    {
      title: "Roll The Ball",
      desc: "Open-world fantasy exploration with dynamic quests.",
      tech: ["Unity", "C#",],
      image: "/roll_the_ball.png",
      demoUrl: "https://github.com/Haris-Cheema/Roll-The-Ball",
      detailsUrl: "#"
    },
    {
      title: "Endless Runner",
      desc: "Open-world fantasy exploration with dynamic quests.",
      tech: ["Unreal Engine", "Blueprints"],
      image: "/endless_runner.png",
      demoUrl: "#",
      detailsUrl: "#"
    }
  ];

  return (
    <section id="games" className="py-24 relative bg-dark">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="text-accent">Games</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-neon rounded-full mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {games.map((game, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden group border border-white/5 hover:border-accent/40 transition-colors"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={game.image}
                  alt={game.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darker via-darker/60 to-transparent opacity-80" />
                <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
              </div>

              <div className="p-8 -mt-20 relative z-10">
                <div className="flex gap-2 mb-4 flex-wrap">
                  {game.tech.map(t => (
                    <span key={t} className="px-3 py-1 text-xs font-semibold bg-dark/80 text-neon border border-neon/20 rounded-full backdrop-blur-sm">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">{game.title}</h3>
                <p className="text-gray-400 mb-6">{game.desc}</p>
                <div className="flex gap-4">
                  <a href={game.detailsUrl} className="flex-1 text-center py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
                    <ExternalLink size={16} /> Details
                  </a>
                  <a href={game.demoUrl} className="flex-1 text-center py-3 rounded-lg bg-accent hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 text-sm font-medium">
                    <Play size={16} fill="currentColor" /> Play
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
