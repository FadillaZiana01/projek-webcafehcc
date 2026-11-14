import type { Metadata } from 'next'
import { MenuGrid } from '@/components/menu-grid'
import { PageIntro } from '@/components/page-intro'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Menu lengkap Kopi Senja: kopi, non-kopi, dan dessert. Pesan langsung via WhatsApp.',
}

export default function MenuPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our Menu"
        title="Diracik dengan sepenuh hati"
        description="Pilih kategori favoritmu, lalu pesan langsung lewat WhatsApp. Semua harga dalam Rupiah."
      />
      <section className="container-site pb-24">
        <MenuGrid />
      </section>
    </>
  )
}
