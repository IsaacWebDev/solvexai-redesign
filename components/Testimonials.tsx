'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow",
    content: "SolvexAI transformed our lead generation process. We saw a 300% increase in qualified leads within the first month.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Marketing Director, GrowthCo",
    content: "The AI-powered creative tools saved us weeks of work. The quality and speed are unmatched in the industry.",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "Founder, StartupHub",
    content: "Their consulting services helped us identify AI opportunities we never knew existed. ROI was immediate.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Trusted by Leaders
          </h2>
          <p className="text-xl text-gray-400">
            See what our clients have to say
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div>
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-gray-400 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
