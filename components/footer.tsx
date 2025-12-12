import { Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Footer() {
  const footerLinks = {
    محتويات: ["كتبي الرقمي", "مقالاتي وأبحاثي", "اتصل بي", "استشارة أم رأي"],
    "مواقعي وحسابي": ["موقعي على الإنترنت", "حسابي على تويتر", "قناتي على يوتيوب", "صفحتي على فيسبوك"],
  }

  return (
    <footer className="relative">
      {/* Angled top edge */}
      <div className="relative">
        <svg
          viewBox="0 0 1440 60"
          className="w-full h-auto"
          preserveAspectRatio="none"
          style={{ backgroundColor: "var(--footer-navy)" }}
        >
          <path d="M0,60 L0,0 L1440,30 L1440,60 Z" fill="var(--footer-navy)" />
        </svg>
      </div>

      <div style={{ backgroundColor: "var(--footer-navy)" }} className="text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <Image
                src="/logo-ibrahim-elmansory.jpg"
                alt="Ibrahim Elmansory"
                width={180}
                height={60}
                className="h-12 w-auto mb-6 brightness-0 invert"
              />
              <div className="flex gap-3">
                <Button variant="ghost" size="icon" className="text-white hover:text-white/80 h-10 w-10">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:text-white/80 h-10 w-10">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:text-white/80 h-10 w-10">
                  <Linkedin className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:text-white/80 h-10 w-10">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:text-white/80 h-10 w-10">
                  <Youtube className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Links Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-lg font-bold mb-4">{title}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/60">© 2025 جميع الحقوق محفوظة - الدكتور إبراهيم المنصوري</p>
            <p className="text-sm text-white/60">
              برمجة <span className="text-white font-semibold">Ahmed Elhenawy</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
