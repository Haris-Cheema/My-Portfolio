"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);
const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);
const TwitterIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
);
const FacebookIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);
const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const WhatsappIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
);
const SnapchatIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.7 2 7.7 5.2 7.7 7.7c0 3-1.6 3.6-2.5 3.6-.5 0-.9.4-.9.9 0 .5.4.9.9.9h1.1c.3 1.3 1 2.2 2 2.7v.5c0 1-.6 1.4-1.2 1.4-.4 0-.8-.2-1.2-.5-.8-.6-1.9-.6-2.6 0-.3.3-.4.8-.4 1.2 0 .9.6 1.4 1.2 1.4h9.8c.6 0 1.2-.5 1.2-1.4 0-.4-.1-.9-.4-1.2-.7-.6-1.8-.6-2.6 0-.4.3-.8.5-1.2.5-.6 0-1.2-.4-1.2-1.4v-.5c1-.5 1.7-1.4 2-2.7h1.1c.5 0 .9-.4.9-.9 0-.5-.4-.9-.9-.9-.9 0-2.5-.6-2.5-3.6 0-2.5-1-5.7-4.3-5.7z"/></svg>
);
export default function Contact() {
  return (
    <section id="contact" className="py-24 relative bg-dark border-t border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In <span className="text-accent">Touch</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-neon rounded-full mx-auto mb-8" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Whether you have a question, want to collaborate on a game, or just want to say hi, 
            I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Name</label>
                <input type="text" className="w-full bg-darker border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors text-white" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Email</label>
                <input type="email" className="w-full bg-darker border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors text-white" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Message</label>
                <textarea rows={5} className="w-full bg-darker border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors text-white resize-none" placeholder="Hello..." />
              </div>
              <button 
                className="w-full py-4 rounded-lg bg-accent text-white font-semibold hover:bg-accent-hover transition-all flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              I'm currently looking for new opportunities, my inbox is always open. 
              Find me on these platforms:
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://github.com/Haris-Cheema" className="w-14 h-14 bg-darker border border-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-accent/10 transition-all">
                <GithubIcon size={24} />
              </a>
              <a href="https://www.linkedin.com/in/haris-cheema-13950831b/?skipRedirect=true" className="w-14 h-14 bg-darker border border-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-accent/10 transition-all">
                <LinkedinIcon size={24} />
              </a>
              <a href="https://x.com/haris_cheeema?s=21" className="w-14 h-14 bg-darker border border-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-accent/10 transition-all">
                <TwitterIcon size={24} />
              </a>
              <a href="https://www.facebook.com/harischeeema?mibextid=wwXIfr&mibextid=wwXIfr" className="w-14 h-14 bg-darker border border-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-accent/10 transition-all">
                <FacebookIcon size={24} />
              </a>
              <a href="https://www.instagram.com/m_haris_cheema?igsh=dzJ0NThqdTd4ZzNz&utm_source=qr" className="w-14 h-14 bg-darker border border-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-accent/10 transition-all">
                <InstagramIcon size={24} />
              </a>
              <a href="https://wa.me/message/BZOZRDAWPIEPO1" className="w-14 h-14 bg-darker border border-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-accent/10 transition-all">
                <WhatsappIcon size={24} />
              </a>
              <a href="https://snapchat.com/t/VkPnTMvi" className="w-14 h-14 bg-darker border border-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:border-accent hover:bg-accent/10 transition-all">
                <SnapchatIcon size={24} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
