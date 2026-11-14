import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { featuredProducts } from '@/lib/menu'
import { galleryImages } from '@/lib/gallery'
import { whatsappLink } from '@/lib/site'
import { ProductCard } from '@/components/product-card'
import { SectionHeading } from '@/components/page-intro'

export function HomeHero() {
  return (
    <section className="container-site grid items-center gap-12 py-12 md:py-20 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="eyebrow">Dessert &amp; Beverage Cafe</p>
        <h1 className="mt-5 text-5xl font-medium leading-[1.05] text-espresso md:text-6xl lg:text-7xl">
          A Little Sweetness, <span className="italic text-coffee">A Lot of Happiness.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          Nikmati berbagai pilihan dessert dan minuman favorit bersama Kopi Senja.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/menu" className="btn-primary">
            Explore Our Menu
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Order Now
          </a>
        </div>
        <a
          href="#featured"
          className="mt-12 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-espresso"
        >
          <ArrowDown className="size-4" aria-hidden="true" />
          Lihat menu andalan
        </a>
      </div>
      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-[0_30px_60px_-25px_rgba(59,41,35,0.45)]">
          <Image
            src="/images/hero.png"
            alt="Cappuccino dengan latte art dan sepotong tiramisu di meja kayu yang diterangi cahaya senja"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-6 left-6 rounded-2xl bg-card px-5 py-4 shadow-lg md:left-[-2rem]">
          <p className="font-serif text-2xl text-espresso">12+</p>
          <p className="text-xs text-muted-foreground">Menu racikan rumah</p>
        </div>
      </div>
    </section>
  )
}

export function FeaturedMenu() {
  return (
    <section id="featured" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Menu Andalan"
            title="Favorit para penikmat senja"
            description="Pilihan terbaik yang paling sering dipesan — dari kopi klasik hingga dessert lembut."
          />
          <Link href="/menu" className="btn-outline self-start md:self-auto">
            Lihat semua menu
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} showOrder={false} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function AboutPreview() {
  return (
    <section className="bg-card py-20 md:py-28">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
          <Image
            src="/images/interior.png"
            alt="Interior Kopi Senja yang hangat dengan meja kayu dan cahaya senja dari jendela besar"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading eyebrow="Tentang Kami" title="Ruang hangat untuk jeda di sela hari" />
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Kopi Senja lahir dari kecintaan pada momen sore — saat cahaya melembut dan obrolan terasa lebih dekat. Kami
            meracik kopi, minuman, dan dessert dengan bahan pilihan, agar setiap sajian membawa rasa hangat yang
            sederhana namun berkesan.
          </p>
          <Link href="/about" className="btn-primary mt-8">
            Kenali cerita kami
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function GalleryPreview() {
  const preview = galleryImages.slice(1, 5)
  return (
    <section className="py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow="Galeri"
          title="Momen kecil di Kopi Senja"
          description="Sekilas suasana, sajian, dan cahaya sore yang membuat kami jatuh cinta."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {preview.map((image, i) => (
            <div
              key={image.src}
              className={`relative overflow-hidden rounded-3xl ${i % 2 === 0 ? 'aspect-[3/4]' : 'aspect-[3/4] md:mt-10'}`}
            >
              <Image
                src={image.src || '/placeholder.svg'}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/gallery" className="btn-outline">
            Buka galeri
          </Link>
        </div>
      </div>
    </section>
  )
}

export function CallToAction() {
  return (
    <section className="container-site pb-20 md:pb-28">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-espresso px-6 py-16 text-center md:px-16 md:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-latte">Sampai jumpa sore ini</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium leading-tight text-cream md:text-5xl">
          Temukan hangatnya di setiap sajian.
        </h2>
        <p className="mx-auto mt-5 max-w-lg leading-relaxed text-cream/70">
          Mampir ke kafe, atau pesan menu favoritmu langsung lewat WhatsApp.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/menu" className="btn-light">
            Explore Our Menu
          </Link>
          <Link
            href="/contact"
            className="btn border border-cream/30 text-cream hover:border-cream hover:bg-cream hover:text-espresso"
          >
            Hubungi Kami
          </Link>
        </div>
      </div>
    </section>
  )
}
