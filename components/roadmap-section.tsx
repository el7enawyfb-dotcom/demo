"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function RoadmapSection() {
  const steps = [
    {
      image: "/purple-shield-security-icon.jpg",
      label: "صياغة المحتوى",
      color: "var(--purple-accent)",
    },
    {
      image: "/red-close-x-cancel-icon.jpg",
      label: "حل الأنشطة في الموقع",
      color: "#FF6B6B",
    },
    {
      image: "/teal-book-education-learning-icon.jpg",
      label: "تحقق من المعلومات الأساسية",
      color: "#4ECDC4",
    },
    {
      image: "/green-people-team-users-icon.jpg",
      label: "فريق العمل عن قريب",
      color: "#95E1D3",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold mb-2" style={{ color: "var(--purple-accent)" }}>
            دليلك للموقع الإلكتروني للدكتور
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: "var(--dark-text)" }}>
            خريطتك لتصفح الموقع
          </h2>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                className="relative text-center"
              >
                {/* Connector line (hidden on mobile, shown on desktop) */}
                {index < steps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-10 right-0 w-full h-0.5 border-t-2 border-dashed border-gray-300 -z-10"
                    style={{ right: "-50%" }}
                  />
                )}

                <div className="flex flex-col items-center gap-3">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center p-4"
                    style={{ backgroundColor: `${step.color}15` }}
                  >
                    <Image
                      src={step.image || "/placeholder.svg"}
                      alt={step.label}
                      width={80}
                      height={80}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-sm font-medium max-w-[120px]" style={{ color: "var(--dark-text)" }}>
                    {step.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
