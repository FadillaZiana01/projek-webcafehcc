'use client'

import { useState } from 'react'
import { categories, products, type CategoryFilter } from '@/lib/menu'
import { ProductCard } from '@/components/product-card'
import { cn } from '@/lib/utils'

export function MenuGrid() {
  const [active, setActive] = useState<CategoryFilter>('All')
  const visible = active === 'All' ? products : products.filter((product) => product.category === active)

  return (
    <div>
      <div role="group" aria-label="Filter kategori menu" className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={cn(
              'min-h-11 rounded-full border px-5 text-sm font-medium transition-colors',
              active === category
                ? 'border-espresso bg-espresso text-cream'
                : 'border-border bg-card text-muted-foreground hover:border-espresso/40 hover:text-espresso',
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {`Menampilkan ${visible.length} menu`}
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
