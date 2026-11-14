import type { Metadata } from 'next'
import { Camera, Clock, MapPin, MessageCircle } from 'lucide-react'
import { PageIntro } from '@/components/page-intro'
import { siteConfig, whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Alamat, jam operasional, WhatsApp, dan Instagram Kopi Senja.',
}

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Mampir, atau sapa kami"
        description="Kami senang mendengar darimu — untuk pesanan, reservasi kecil, atau sekadar bertanya menu hari ini."
      />

      <section className="container-site grid gap-6 pb-24 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-4">
          <InfoCard icon={MapPin} title="Alamat">
            <p>{siteConfig.address}</p>
          </InfoCard>

          <InfoCard icon={Clock} title="Jam Operasional">
            <dl className="space-y-1">
              {siteConfig.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4">
                  <dt>{row.days}</dt>
                  <dd className="font-medium text-espresso">{row.time}</dd>
                </div>
              ))}
            </dl>
          </InfoCard>

          <InfoCard icon={MessageCircle} title="WhatsApp">
            <p>{siteConfig.whatsappDisplay}</p>
          </InfoCard>

          <InfoCard icon={Camera} title="Instagram">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-latte underline-offset-4 hover:text-espresso"
            >
              {siteConfig.instagramHandle}
            </a>
          </InfoCard>

          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-2 min-h-12">
            <MessageCircle className="size-4" aria-hidden="true" />
            Chat via WhatsApp
          </a>
          <p className="text-xs text-muted-foreground">
            Informasi dalam tanda kurung [ ] adalah placeholder dan dapat diubah di <code>lib/site.ts</code>.
          </p>
        </div>

        <div
          role="region"
          aria-label="Area peta lokasi"
          className="flex min-h-[360px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-latte bg-card p-8 text-center lg:min-h-full"
        >
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-latte/50 text-espresso">
            <MapPin className="size-6" aria-hidden="true" />
          </span>
          <p className="mt-5 font-serif text-2xl text-espresso">Google Maps</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            [Tempel kode embed Google Maps lokasi kafe di sini — ganti area ini dengan elemen iframe dari Google Maps.]
          </p>
        </div>
      </section>
    </>
  )
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' }>
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-4 rounded-3xl bg-card p-6 shadow-[0_8px_30px_-12px_rgba(59,41,35,0.15)]">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-latte/50 text-espresso">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="flex-1 text-sm leading-relaxed text-muted-foreground">
        <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-coffee">{title}</h2>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  )
}
