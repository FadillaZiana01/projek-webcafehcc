import Link from 'next/link'
import { Camera, MapPin, MessageCircle, Mail } from 'lucide-react'
import { navLinks, siteConfig, whatsappLink } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <p className="font-serif text-2xl font-semibold tracking-[0.12em]">KOPI SENJA</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">{siteConfig.tagline}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Kopi Senja"
              className="inline-flex size-11 items-center justify-center rounded-full border border-cream/20 transition-colors hover:bg-cream hover:text-espresso"
            >
              <Camera className="size-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Kopi Senja"
              className="inline-flex size-11 items-center justify-center rounded-full border border-cream/20 transition-colors hover:bg-cream hover:text-espresso"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Navigasi footer">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-latte">Jelajahi</p>
          <ul className="mt-5 flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-cream/80 transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-latte">Kontak</p>
          <ul className="mt-5 flex flex-col gap-4 text-sm text-cream/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-latte" aria-hidden="true" />
              <span>{siteConfig.address}</span>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-latte" aria-hidden="true" />
              <span>{siteConfig.whatsappDisplay}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-latte" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="container-site py-6 text-xs text-cream/60">© 2026 Kopi Senja. All rights reserved.</p>
      </div>
    </footer>
  )
}
