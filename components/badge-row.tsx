"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function BadgeRow() {
  const badges = Array(6).fill(null)

  return (
    <section className="py-4 sm:py-6 lg:py-8 bg-white border-y">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-4 sm:gap-6 lg:gap-8 flex-wrap overflow-x-auto">
          {badges.map((_, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="flex-shrink-0"
            >
              <Image
                src={`/institutional-seal-badge-.jpg?height=80&width=80&query=institutional seal badge ${index + 1}`}
                alt={`شعار مؤسسة ${index + 1}`}
                width={60}
                height={60}
                className="grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100 sm:w-[70px] sm:h-[70px] lg:w-[80px] lg:h-[80px]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
