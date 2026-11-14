'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-cream/90 backdrop-blur-md">
      <div className="container-site flex h-18 items-center justify-between gap-6">
        <Link href="/" className="font-serif text-xl font-semibold tracking-[0.12em] text-espresso">
          KOPI SENJA
        </Link>

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'relative py-2 text-sm transition-colors hover:text-espresso',
                    isActive(link.href)
                      ? 'font-medium text-espresso after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-espresso'
                      : 'text-muted-foreground',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary hidden sm:inline-flex">
            Order Now
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-espresso hover:bg-latte/40 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Navigasi seluler"
        className={cn('border-t border-border/70 bg-cream md:hidden', open ? 'block' : 'hidden')}
      >
        <ul className="container-site flex flex-col py-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={cn(
                  'flex min-h-12 items-center rounded-lg px-3 text-base',
                  isActive(link.href) ? 'bg-latte/40 font-medium text-espresso' : 'text-muted-foreground',
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mt-3 pb-2">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
              Order Now
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
