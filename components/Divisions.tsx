'use client'

import { motion } from 'framer-motion'
import { Code, Target, Palette, Lightbulb, ArrowRight } from 'lucide-react'

const divisions = [
  {
    icon: Code,
    title: "Development",
    tagline: "Build",
    description: "Modern websites, AI receptionists, and custom automation solutions.",
    services: ["Websites & Apps", "AI Receptionist", "Custom Automation"],
    gradient: "from-blue-600 to-cyan-600",
    delay: 0.1,
  },
  {
    icon: Target,
    title: "Lead Generation",
    tagline: "Capture",
    description: "Automated lead capture, AI-powered outreach, and seamless CRM integration.",
    services: ["Automated Capture", "AI Outreach", "CRM Integration"],
    gradient: "from-purple-600 to-pink-600",
    delay: 0.2,
  },
  {
    icon: Palette,
    title: "Marketing & Creative",
    tagline: "Create",
    description: "AI-generated images, video editing, and engaging social media content.",
    services: ["AI Images/Videos", "Video Editing", "Social Content"],
    gradient: "from-pink-600 to-rose-600",
    delay: 0.3,
  },
  {
    icon: Lightbulb,
    title: "Consulting",
    tagline: "Strategize",
    description: "AI audits, strategic roadmaps, and comprehensive integration planning.",
    services: ["AI Audits", "Strategy", "Integration Planning"],
    gradient: "from-cyan-600 to-teal-600",
    delay: 0.4,
  },
]

export default function Divisions() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Our Divisions
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Four specialized teams working in harmony to transform your business
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {divisions.map((division, index) => (
            <motion.div
              key={division.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: division.delay }}
              whileHover={{ scale: 1.02, rotateY: 2 }}
              className="group relative"
            >
              {/* Glassmorphism Card */}
              <div className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden">
                {/* Gradient Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${division.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${division.gradient} mb-6`}>
                  <division.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title & Tagline */}
                <div className="mb-4">
                  <h3 className="text-3xl font-bold text-white mb-2">
                    {division.title}
                  </h3>
                  <p className={`text-lg font-semibold bg-gradient-to-r ${division.gradient} bg-clip-text text-transparent`}>
                    {division.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-gray-400 mb-6">
                  {division.description}
                </p>

                {/* Services List */}
                <ul className="space-y-3 mb-6">
                  {division.services.map((service, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${division.gradient}`} />
                      {service}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button className={`group/btn flex items-center gap-2 text-white font-semibold hover:gap-4 transition-all`}>
                  <span className={`bg-gradient-to-r ${division.gradient} bg-clip-text text-transparent`}>
                    Learn More
                  </span>
                  <ArrowRight className={`w-4 h-4 opacity-0 group-hover/btn:opacity-100 transition-opacity`} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
