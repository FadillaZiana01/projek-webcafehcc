import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import type { Product } from '@/lib/menu'
import { formatRupiah, whatsappLink } from '@/lib/site'

export function ProductCard({ product, showOrder = true }: { product: Product; showOrder?: boolean }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-[0_8px_30px_-12px_rgba(59,41,35,0.18)] transition-shadow duration-300 hover:shadow-[0_16px_40px_-12px_rgba(59,41,35,0.28)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={`${product.name} — ${product.description}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-xs font-medium text-espresso">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-semibold text-espresso">{product.name}</h3>
          <p className="shrink-0 text-sm font-semibold text-coffee">{formatRupiah(product.price)}</p>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
        {showOrder && (
          <a
            href={whatsappLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-5 w-full"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Pesan via WhatsApp
            <span className="sr-only">{`: ${product.name}`}</span>
          </a>
        )}
      </div>
    </article>
  )
}
