'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryImage } from '@/lib/gallery'

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const close = useCallback(() => {
    setIndex(null)
    triggerRef.current?.focus()
  }, [])
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length)),
    [images.length],
  )
  const next = useCallback(() => setIndex((i) => (i === null ? i : (i + 1) % images.length)), [images.length])

  useEffect(() => {
    if (index === null) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') prev()
      if (event.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index === null, close, prev, next]) // eslint-disable-line react-hooks/exhaustive-deps

  const current = index === null ? null : images[index]

  return (
    <>
      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {images.map((image, i) => (
          <li key={image.src} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={(event) => {
                triggerRef.current = event.currentTarget
                setIndex(i)
              }}
              className="group relative block w-full overflow-hidden rounded-3xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee"
              aria-label={`Perbesar foto: ${image.caption}`}
            >
              <div className={image.tall ? 'relative aspect-[3/4]' : 'relative aspect-[4/3]'}>
                <Image
                  src={image.src || '/placeholder.svg'}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/70 to-transparent p-4 text-left text-sm font-medium text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                {image.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${index + 1} dari ${images.length}: ${current.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/95 p-4 animate-in fade-in duration-200"
          onClick={(event) => {
            if (event.target === event.currentTarget) close()
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Tutup"
            className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream hover:text-espresso"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={prev}
            aria-label="Foto sebelumnya"
            className="absolute left-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream hover:text-espresso md:left-6"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>

          <figure className="flex max-h-full w-full max-w-4xl flex-col items-center">
            <div className="relative h-[70vh] w-full">
              <Image src={current.src || '/placeholder.svg'} alt={current.alt} fill sizes="90vw" className="object-contain" priority />
            </div>
            <figcaption className="mt-4 text-center text-sm text-cream/80">
              <span className="font-serif text-lg text-cream">{current.caption}</span>
              <span className="ml-3">{`${index + 1} / ${images.length}`}</span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={next}
            aria-label="Foto berikutnya"
            className="absolute right-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream hover:text-espresso md:right-6"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  )
}
