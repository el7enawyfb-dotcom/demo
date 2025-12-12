"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { motion } from "framer-motion"

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "محمد",
      text: "الدكتور إبراهيم يقدم محتوى علمي رائع في مجال الاقتصاد الإسلامي، استفدت كثيرًا من مقالاته وأبحاثه المتميزة.",
      rating: 5,
    },
    {
      name: "أحمد",
      text: "موقع متميز يجمع بين العلم الشرعي والاقتصاد الحديث، أنصح الجميع بمتابعة محتوى الدكتور إبراهيم.",
      rating: 5,
    },
    {
      name: "سارة",
      text: "أسلوب الدكتور في الشرح واضح ومبسط، يسهل فهم المفاهيم الاقتصادية المعقدة بطريقة سلسة.",
      rating: 5,
    },
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20" style={{ backgroundColor: "var(--light-bg)" }}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 lg:mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold mb-2" style={{ color: "var(--purple-accent)" }}>
            ماذا يقول المتابعون
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold" style={{ color: "var(--dark-text)" }}>
            تعليقات القرّاء
            <br />
            وآرائهم عن كتاب د. إبراهيم
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6 sm:p-8">
                  {/* Stars with animation */}
                  <div className="flex justify-center gap-1 mb-4">
                    {Array(testimonial.rating)
                      .fill(null)
                      .map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: i * 0.1 }}
                        >
                          <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                  </div>

                  {/* Quote */}
                  <p
                    className="text-center text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6"
                    style={{ color: "var(--gray-text)" }}
                  >
                    {testimonial.text}
                  </p>

                  {/* Name */}
                  <p className="text-center font-bold text-sm sm:text-base" style={{ color: "var(--dark-text)" }}>
                    {testimonial.name}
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
