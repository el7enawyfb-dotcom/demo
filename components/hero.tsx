"use client"

import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import { useState } from "react"
import VideoModal from "./video-modal"

export default function Hero() {
  const [videoModalOpen, setVideoModalOpen] = useState(false)

  return (
    <>
      <section className="relative overflow-hidden" style={{ backgroundColor: "var(--hero-bg)" }}>
        <div className="container mx-auto px-4 py-8 sm:py-12 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1 text-center lg:text-right"
            >
              <h1
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 leading-tight text-balance"
                style={{ color: "var(--dark-text)" }}
              >
                الموقع الرسمي للدكتور
                <br />
                <span className="text-[var(--orange-cta)]">إبراهيم المنصوري</span>
              </h1>
              <p
                className="text-sm sm:text-base lg:text-lg xl:text-xl mb-6 sm:mb-8 leading-relaxed text-pretty"
                style={{ color: "var(--gray-text)" }}
              >
                في إطار سعيه الحثيث إلى نشر العلم النافع الذي يأتي ثمره في العاجل والآجل، فإن الدكتور إبراهيم المنصوري
                يسعى جاهدًا لتقديم محتوى علمي متميز في مجال الاقتصاد الإسلامي والمعاملات المالية المعاصرة، مع التركيز على
                تيسير العلم والفقه للجميع.
              </p>

              {/* CTAs */}
              <div className="flex items-center gap-3 sm:gap-4 justify-center lg:justify-start flex-wrap">
                <Button
                  size="lg"
                  className="text-white font-bold px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 text-sm sm:text-base rounded-lg"
                  style={{ backgroundColor: "var(--orange-cta)" }}
                >
                  اكتشف محتواي الآن
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  onClick={() => setVideoModalOpen(true)}
                  className="gap-2 sm:gap-3 font-semibold px-3 sm:px-4 lg:px-6 py-4 sm:py-5 lg:py-6 text-sm sm:text-base rounded-full"
                  style={{ color: "var(--purple-accent)" }}
                >
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "var(--purple-accent)" }}
                  >
                    <Play className="h-4 w-4 sm:h-5 sm:w-5 text-white fill-white mr-1" />
                  </div>
                  <span className="hidden sm:inline">شاهد الفيديو التعريفي</span>
                  <span className="sm:hidden">الفيديو</span>
                </Button>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative w-full max-w-[350px] sm:max-w-[450px] lg:max-w-[500px] mx-auto">
                {/* Decorative elements */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 w-16 h-16 sm:w-24 sm:h-24 rounded-full"
                  style={{ backgroundColor: "#FFD700", opacity: 0.3 }}
                />
                <motion.div
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 w-20 h-20 sm:w-32 sm:h-32 rounded-full"
                  style={{ backgroundColor: "var(--purple-accent)", opacity: 0.2 }}
                />

                <Image
                  src="/images/dr-ibrahim-almansory-pic.jpg"
                  alt="الدكتور إبراهيم المنصوري"
                  width={500}
                  height={500}
                  className="relative z-10 rounded-2xl sm:rounded-3xl shadow-2xl object-cover w-full"
                  priority
                />
              </div>
            </motion.div>
          </div>

          {/* Bottom text with animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-8 sm:mt-12"
          >
            <motion.p
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="text-xs sm:text-sm"
              style={{ color: "var(--purple-accent)" }}
            >
              اطلع على آخر ما كتب د. إبراهيم في
              <span className="font-bold mx-1">موقعه</span>
            </motion.p>
          </motion.div>
        </div>
      </section>

      <VideoModal open={videoModalOpen} onClose={() => setVideoModalOpen(false)} />
    </>
  )
}
