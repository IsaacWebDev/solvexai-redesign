'use client'

import { motion } from 'framer-motion'

const technologies = [
  "Next.js", "React", "Tailwind CSS", "TypeScript", "OpenAI", 
  "Anthropic", "Gemini", "Vercel", "GitHub", "Framer Motion",
  "Node.js", "Python", "PostgreSQL", "MongoDB", "AWS"
]

export default function TechStack() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Powered by Industry Leaders
          </h2>
          <p className="text-gray-400">
            We work with the best technology stack in the industry
          </p>
        </motion.div>
      </div>

      {/* Infinite Scroll Marquee */}
      <div className="relative">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-8 pr-8"
          >
            {[...technologies, ...technologies].map((tech, i) => (
              <div
                key={i}
                className="flex-shrink-0 px-8 py-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium whitespace-nowrap"
              >
                {tech}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
