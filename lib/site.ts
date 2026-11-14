/**
 * Central business configuration.
 * Replace the bracketed placeholder values with the cafe's real details.
 */
export const siteConfig = {
  name: 'Kopi Senja',
  tagline: 'Temukan Hangatnya di Setiap Sajian.',
  // WhatsApp number in international format, digits only (e.g. 6281234567890).
  whatsappNumber: '6280000000000',
  whatsappDisplay: '[+62 800-0000-0000]',
  instagramHandle: '[@kopisenja]',
  instagramUrl: 'https://instagram.com/',
  address: '[Alamat Kafe — Jalan, Kota, Kode Pos]',
  hours: [
    { days: 'Senin – Jumat', time: '[08.00 – 22.00]' },
    { days: 'Sabtu – Minggu', time: '[09.00 – 23.00]' },
  ],
  email: '[hello@kopisenja.id]',
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
] as const

export function whatsappLink(productName?: string) {
  const message = productName
    ? `Halo Kopi Senja, saya ingin memesan ${productName}.`
    : 'Halo Kopi Senja, saya ingin memesan.'
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function formatRupiah(value: number) {
  return `Rp${value.toLocaleString('id-ID')}`
}
