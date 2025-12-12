"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"

export default function InfographicsSection() {
  const infographics = [
    {
      title: "تبسيط الشرح وتلخيصه",
      description:
        "في رسومات توضيحية تسهيلية يتخللها أسئلة استنباطية ورسوم توضيحية للتوضيح المفاهيم الاقتصادية الأساسية",
      percentage: 69,
      color: "#4ECDC4",
    },
    {
      title: "تبسيط الشرح وتلخيصه",
      description:
        "في رسومات توضيحية تسهيلية يتخللها أسئلة استنباطية ورسوم توضيحية للتوضيح المفاهيم الاقتصادية الأساسية",
      percentage: 69,
      color: "#95E1D3",
    },
    {
      title: "تبسيط الشرح وتلخيصه",
      description:
        "في رسومات توضيحية تسهيلية يتخللها أسئلة استنباطية ورسوم توضيحية للتوضيح المفاهيم الاقتصادية الأساسية",
      percentage: 69,
      color: "#FFB6C1",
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
            ما يميز محتواه الإلكتروني
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: "var(--dark-text)" }}>
            تبسيط الشرح وتلخيصه
            <br />
            في رسومات توضيحية تسهيلية للعلم
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {infographics.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="p-8">
                  {/* Chart visualization */}
                  <div className="relative w-40 h-40 mx-auto mb-6">
                    <svg viewBox="0 0 160 160" className="transform -rotate-90">
                      <circle cx="80" cy="80" r="70" fill="none" stroke="#E5E7EB" strokeWidth="12" />
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke={item.color}
                        strokeWidth="12"
                        strokeDasharray={`${item.percentage * 4.4} ${440 - item.percentage * 4.4}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-3xl font-bold" style={{ color: item.color }}>
                        {item.percentage}%
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold mb-3 text-center" style={{ color: "var(--dark-text)" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-center leading-relaxed" style={{ color: "var(--gray-text)" }}>
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
