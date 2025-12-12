"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { motion } from "framer-motion"

export default function EconomicsSection() {
  const features = [
    "في إطار سعيه الحثيث إلى نشر العلم النافع في الاقتصاد الإسلامي",
    "فإن الدكتور إبراهيم يسعى جاهدًا لتقديم محتوى علمي متميز",
    "مع التركيز على تيسير العلم والفقه للجميع بأسلوب مبسط",
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 lg:mb-12"
        >
          <p className="text-xs sm:text-sm font-semibold mb-2" style={{ color: "var(--purple-accent)" }}>
            تخصص الدكتور إبراهيم
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4" style={{ color: "var(--dark-text)" }}>
            الاقتصاد والمعاملات المالية في
            <br />
            الاقتصاد الإسلامي
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 sm:space-y-6"
          >
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed" style={{ color: "var(--gray-text)" }}>
              الدكتور إبراهيم المنصوري يتمتع بخبرة واسعة في مجال الاقتصاد الإسلامي والمعاملات المالية المعاصرة، حيث يسعى
              جاهدًا لتقديم حلول شرعية للمسائل الاقتصادية المعاصرة.
            </p>

            <div className="space-y-3 sm:space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-2 sm:gap-3"
                >
                  <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5 sm:mt-1">
                    <Check className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                  </div>
                  <p className="text-xs sm:text-sm lg:text-base" style={{ color: "var(--gray-text)" }}>
                    {feature}
                  </p>
                </motion.div>
              ))}
            </div>

            <Button
              size="lg"
              className="text-white font-bold px-6 sm:px-8 py-4 sm:py-5 lg:py-6 mt-3 sm:mt-4 text-sm sm:text-base"
              style={{ backgroundColor: "var(--orange-cta)" }}
            >
              اقرأ المزيد
            </Button>
          </motion.div>

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="relative bg-gradient-to-br from-yellow-200 to-yellow-400 rounded-full aspect-square max-w-[300px] sm:max-w-[400px] lg:max-w-[450px] mx-auto overflow-hidden">
              <Image
                src="/businessman-with-growth-chart-illustration.jpg"
                alt="رسم توضيحي للاقتصاد"
                width={450}
                height={450}
                className="object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
