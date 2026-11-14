import type { Metadata } from 'next'
import { GalleryGrid } from '@/components/gallery-grid'
import { PageIntro } from '@/components/page-intro'
import { galleryImages } from '@/lib/gallery'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Galeri foto Kopi Senja: minuman, dessert, interior, dan suasana kafe.',
}

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        eyebrow="Gallery"
        title="Cerita dalam bingkai"
        description="Kopi, dessert, dan suasana hangat Kopi Senja. Klik foto untuk melihat lebih dekat."
      />
      <section className="container-site pb-24">
        <GalleryGrid images={galleryImages} />
      </section>
    </>
  )
}
