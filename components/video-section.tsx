"use client"

import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useState } from "react"
import VideoModal from "./video-modal"

export default function VideoSection() {
  const [videoModalOpen, setVideoModalOpen] = useState(false)

  return (
    <>
      <section className="py-20" style={{ backgroundColor: "var(--light-bg)" }}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
          >
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer group"
              style={{ backgroundColor: "var(--footer-navy)" }}
              onClick={() => setVideoModalOpen(true)}
            >
              <div className="aspect-video flex items-center justify-center relative">
                {/* Background pattern/image */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600" />
                </div>

                {/* Play button */}
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="relative z-10">
                  <Button
                    size="lg"
                    className="w-20 h-20 rounded-full"
                    style={{ backgroundColor: "var(--purple-accent)" }}
                  >
                    <Play className="h-8 w-8 text-white fill-white mr-1" />
                  </Button>
                </motion.div>

                {/* Title overlay */}
                <div className="absolute bottom-6 right-6 left-6 z-10">
                  <h3 className="text-white text-2xl font-bold text-center">شاهد الفيديو التعريفي</h3>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <VideoModal open={videoModalOpen} onClose={() => setVideoModalOpen(false)} />
    </>
  )
}
