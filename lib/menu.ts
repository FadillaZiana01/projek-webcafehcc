export type Category = 'Coffee' | 'Non-Coffee' | 'Dessert'

export type Product = {
  id: string
  name: string
  category: Category
  description: string
  price: number
  image: string
  featured?: boolean
}

export const categories = ['All', 'Coffee', 'Non-Coffee', 'Dessert'] as const
export type CategoryFilter = (typeof categories)[number]

export const products: Product[] = [
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Coffee',
    description: 'Espresso seimbang dengan susu hangat dan busa lembut yang tebal.',
    price: 25000,
    image: '/images/cappuccino.png',
    featured: true,
  },
  {
    id: 'cafe-latte',
    name: 'Cafe Latte',
    category: 'Coffee',
    description: 'Perpaduan espresso dan susu creamy dengan rasa yang halus.',
    price: 27000,
    image: '/images/cafe-latte.png',
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'Coffee',
    description: 'Espresso dengan air panas, bold dan bersih di setiap tegukan.',
    price: 20000,
    image: '/images/americano.png',
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'Coffee',
    description: 'Susu dingin, espresso, dan siraman karamel yang manis legit.',
    price: 30000,
    image: '/images/caramel-macchiato.png',
    featured: true,
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    category: 'Non-Coffee',
    description: 'Matcha premium berpadu susu segar, earthy dan menenangkan.',
    price: 28000,
    image: '/images/matcha-latte.png',
    featured: true,
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    category: 'Non-Coffee',
    description: 'Cokelat hangat yang kaya dan pekat, cocok untuk sore hari.',
    price: 24000,
    image: '/images/chocolate.png',
  },
  {
    id: 'strawberry-milk',
    name: 'Strawberry Milk',
    category: 'Non-Coffee',
    description: 'Susu segar dengan saus stroberi buatan sendiri yang menyegarkan.',
    price: 25000,
    image: '/images/strawberry-milk.png',
  },
  {
    id: 'red-velvet',
    name: 'Red Velvet',
    category: 'Non-Coffee',
    description: 'Minuman red velvet lembut dengan sentuhan cokelat dan vanila.',
    price: 27000,
    image: '/images/red-velvet.png',
  },
  {
    id: 'cheesecake',
    name: 'Cheesecake',
    category: 'Dessert',
    description: 'Cheesecake lembut dan creamy dengan dasar biskuit renyah.',
    price: 30000,
    image: '/images/cheesecake.png',
  },
  {
    id: 'chocolate-brownies',
    name: 'Chocolate Brownies',
    category: 'Dessert',
    description: 'Brownies fudgy dengan permukaan crackly dan cokelat pekat.',
    price: 22000,
    image: '/images/brownies.png',
  },
  {
    id: 'croffle',
    name: 'Croffle',
    category: 'Dessert',
    description: 'Croissant waffle renyah dengan gula halus dan es krim vanila.',
    price: 25000,
    image: '/images/croffle.png',
  },
  {
    id: 'tiramisu',
    name: 'Tiramisu',
    category: 'Dessert',
    description: 'Lapisan mascarpone dan ladyfinger berendam kopi, ditabur kakao.',
    price: 32000,
    image: '/images/tiramisu.png',
    featured: true,
  },
]

export const featuredProducts = products.filter((product) => product.featured)
