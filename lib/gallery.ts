export type GalleryImage = {
  src: string
  alt: string
  caption: string
  tall?: boolean
}

export const galleryImages: GalleryImage[] = [
  { src: '/images/hero.png', alt: 'Cappuccino dan tiramisu di meja kayu dekat jendela', caption: 'Sore di Kopi Senja', tall: true },
  { src: '/images/interior.png', alt: 'Interior kafe minimalis dengan meja kayu dan cahaya senja', caption: 'Ruang yang hangat' },
  { src: '/images/barista.png', alt: 'Barista menuangkan susu untuk latte art', caption: 'Dibuat dengan tangan', tall: true },
  { src: '/images/tiramisu.png', alt: 'Sepotong tiramisu dengan taburan kakao', caption: 'Tiramisu' },
  { src: '/images/matcha-latte.png', alt: 'Matcha latte dengan latte art daun', caption: 'Matcha Latte' },
  { src: '/images/atmosphere.png', alt: 'Kursi dekat jendela saat senja dengan kopi dan buku', caption: 'Waktu senja', tall: true },
  { src: '/images/counter.png', alt: 'Meja bar kopi dengan mesin espresso dan etalase pastry', caption: 'Coffee bar' },
  { src: '/images/croffle.png', alt: 'Croffle dengan gula halus dan es krim vanila', caption: 'Croffle' },
  { src: '/images/caramel-macchiato.png', alt: 'Es caramel macchiato dengan siraman karamel', caption: 'Caramel Macchiato', tall: true },
  { src: '/images/beans.png', alt: 'Biji kopi sangrai dalam mangkuk keramik', caption: 'Biji pilihan' },
  { src: '/images/cheesecake.png', alt: 'Sepotong cheesecake creamy di piring keramik', caption: 'Cheesecake' },
  { src: '/images/cappuccino.png', alt: 'Cappuccino dengan latte art rosetta', caption: 'Cappuccino' },
]
