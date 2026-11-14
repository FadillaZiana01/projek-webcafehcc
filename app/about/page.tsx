import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Coffee, HeartHandshake, Leaf, Sparkles } from 'lucide-react'
import { PageIntro, SectionHeading } from '@/components/page-intro'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Cerita, filosofi, misi, dan nilai di balik Kopi Senja.',
}

const values = [
  { icon: Coffee, title: 'Racikan Jujur', text: 'Setiap minuman dibuat per pesanan, tanpa jalan pintas.' },
  { icon: Leaf, title: 'Bahan Pilihan', text: 'Biji kopi sangrai segar, susu segar, dan bahan dessert berkualitas.' },
  { icon: HeartHandshake, title: 'Ramah & Hangat', text: 'Kami ingin setiap tamu merasa seperti pulang ke rumah.' },
  { icon: Sparkles, title: 'Detail Kecil', text: 'Dari latte art hingga piring keramik — semua kami perhatikan.' },
]

const highlights = [
  { value: '100%', label: 'Dessert dibuat di dapur sendiri' },
  { value: 'Harian', label: 'Biji kopi disangrai segar' },
  { value: '12', label: 'Menu racikan khas' },
]

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Us"
        title="Hangatnya senja, dalam secangkir kopi"
        description="Kopi Senja adalah kafe dessert dan minuman yang tumbuh dari satu keinginan sederhana: menghadirkan jeda yang manis di tengah hari yang sibuk."
      />

      <section className="container-site">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2.5rem] md:aspect-[21/9]">
          <Image
            src="/images/atmosphere.png"
            alt="Kursi dekat jendela di Kopi Senja saat senja dengan secangkir kopi dan buku terbuka"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <SectionHeading eyebrow="Cerita Kami" title="Berawal dari obrolan sore yang tak ingin selesai" />
        <div className="space-y-5 leading-relaxed text-muted-foreground">
          <p>
            Nama Kopi Senja terinspirasi dari waktu favorit kami — saat matahari mulai turun, cahaya berubah keemasan, dan
            orang-orang berhenti sejenak untuk menikmati sesuatu yang hangat.
          </p>
          <p>
            Dari dapur kecil, kami mulai bereksperimen dengan kopi dan dessert rumahan. Kini, Kopi Senja menjadi ruang
            untuk bertemu, bekerja santai, atau sekadar menikmati sepotong kue bersama minuman favorit.
          </p>
        </div>
      </section>

      <section className="bg-card py-20 md:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image
                src="/images/barista.png"
                alt="Barista Kopi Senja menuangkan susu untuk membuat latte art"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-3xl">
              <Image
                src="/images/counter.png"
                alt="Meja bar Kopi Senja dengan mesin espresso dan etalase pastry"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Filosofi" title="Sederhana, hangat, dan dibuat dengan niat" />
            <blockquote className="mt-8 border-l-2 border-latte pl-6 font-serif text-2xl italic leading-snug text-espresso">
              {'“Kami percaya kebahagiaan sering datang dari hal kecil — secangkir kopi yang pas dan manis yang secukupnya.”'}
            </blockquote>
            <div className="mt-10">
              <p className="eyebrow">Misi Kami</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Menyajikan minuman dan dessert berkualitas dengan harga bersahabat, dalam ruang yang nyaman bagi siapa
                saja.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-site py-20 md:py-28">
        <SectionHeading align="center" eyebrow="Nilai Kami" title="Yang kami pegang di setiap sajian" />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-3xl bg-card p-7 shadow-[0_8px_30px_-12px_rgba(59,41,35,0.15)]">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-latte/50 text-espresso">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-espresso">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-site pb-20 md:pb-28">
        <div className="grid gap-10 rounded-[2.5rem] bg-espresso p-8 md:grid-cols-[1.2fr_2fr] md:p-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-latte">Kualitas Produk</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight text-cream md:text-4xl">Rasa yang konsisten, setiap hari.</h2>
            <Link href="/menu" className="btn-light mt-8">
              Lihat menu
            </Link>
          </div>
          <dl className="grid gap-6 sm:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.label} className="border-t border-cream/15 pt-5">
                <dt className="sr-only">{item.label}</dt>
                <dd className="font-serif text-4xl text-cream">{item.value}</dd>
                <dd className="mt-2 text-sm text-cream/70">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
