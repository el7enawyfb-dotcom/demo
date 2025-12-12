"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import Image from "next/image"

export default function ServicesGrid() {
  const services = [
    {
      image: "/colorful-google-analytics-chart-icon-with-bar-grap.jpg",
      title: "دراسات وأبحاث متعمقة",
      description:
        "نقدم دراسات علمية متخصصة في مجال الاقتصاد الإسلامي والمعاملات المالية المعاصرة، تتسم بالعمق والدقة والموضوعية العلمية.",
      link: "معرفة المزيد",
      color: "#EA4335",
    },
    {
      image: "/colorful-upward-trending-chart-analytics-icon.jpg",
      title: "رسوم بيانية واضحة",
      description:
        "نوفر تمثيلًا بصريًا واضحًا للبيانات والإحصاءات الاقتصادية، مما يسهل فهم المفاهيم المعقدة بطريقة مبسطة وجذابة.",
      link: "معرفة المزيد",
      color: "#4285F4",
    },
    {
      image: "/green-shield-security-protection-icon.jpg",
      title: "رحلة تعليمية مُنظمة",
      description:
        "نقدم مسارًا تعليميًا منظمًا يناسب جميع المستويات، من المبتدئين إلى المتخصصين، لفهم الاقتصاد الإسلامي بشكل شامل.",
      link: "معرفة المزيد",
      color: "#34A853",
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
            ما يميز محتواه الإلكتروني
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4" style={{ color: "var(--dark-text)" }}>
            يشمل الموقع على عدد من
            <br />
            من الفروع لتسهيل التصفح
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow">
                <CardContent className="p-6 sm:p-8 text-center">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                    className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6"
                  >
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      width={80}
                      height={80}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                  <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4" style={{ color: "var(--dark-text)" }}>
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6" style={{ color: "var(--gray-text)" }}>
                    {service.description}
                  </p>
                  <a
                    href="#"
                    className="text-xs sm:text-sm font-semibold hover:underline"
                    style={{ color: service.color }}
                  >
                    {service.link}
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
