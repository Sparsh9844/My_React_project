export const categories = [
  { id: "electronics", name: "Electronics" },
  { id: "fashion", name: "Fashion" },
  { id: "home", name: "Home & Kitchen" },
  { id: "beauty", name: "Beauty" },
  { id: "sports", name: "Sports" },
  { id: "books", name: "Books" },
];

/** @type {Array<{
 * id: string,
 * title: string,
 * brand: string,
 * category: string,
 * price: number,
 * rating: number,
 * ratingCount: number,
 * images: string[],
 * description: string,
 * tags: string[]
 * }>} */
export const products = [
  {
    id: "p-echo",
    title: "Aura Echo Wireless Headphones (ANC, 40h Battery)",
    brand: "Aura",
    category: "electronics",
    price: 129.99,
    rating: 4.6,
    ratingCount: 3127,
    images: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Premium noise cancelling headphones with plush comfort, punchy bass, and a clean, minimalist design. Great for work, travel, and focus.",
    tags: ["audio", "anc", "wireless"],
  },
  {
    id: "p-kindle",
    title: "PaperLite E‑Reader (Warm Light, 16GB)",
    brand: "PaperLite",
    category: "electronics",
    price: 99.0,
    rating: 4.4,
    ratingCount: 18412,
    images: [
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Read anywhere with a paper-like display and warm front light. Weeks of battery life and distraction-free focus.",
    tags: ["reading", "e-ink"],
  },
  {
    id: "p-sneakers",
    title: "Nova Knit Sneakers (Everyday Comfort)",
    brand: "Nova",
    category: "fashion",
    price: 74.5,
    rating: 4.2,
    ratingCount: 2650,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1528701800489-20be3caa63ea?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Lightweight knit upper and cushioned sole for all-day wear. Clean silhouette that pairs with anything.",
    tags: ["shoes", "comfort"],
  },
  {
    id: "p-lamp",
    title: "Arc Desk Lamp (Dimmable, USB‑C)",
    brand: "Arc",
    category: "home",
    price: 39.99,
    rating: 4.5,
    ratingCount: 5481,
    images: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Modern, low-glare desk lamp with smooth dimming and a minimal footprint. Includes a USB‑C port for charging.",
    tags: ["lighting", "office"],
  },
  {
    id: "p-pan",
    title: 'Ceramic Nonstick Pan (10")',
    brand: "Culina",
    category: "home",
    price: 28.0,
    rating: 4.3,
    ratingCount: 9012,
    images: [
      "https://m.media-amazon.com/images/I/71eutvoY1LL.jpg",
      "https://m.media-amazon.com/images/I/71eutvoY1LL.jpg",
    ],
    description:
      "Quick-release ceramic coating for easy cooking and cleanup. Even heating and comfy handle.",
    tags: ["cooking", "kitchen"],
  },
  {
    id: "p-serum",
    title: "Glow Vitamin C Serum (Brightening)",
    brand: "GlowLab",
    category: "beauty",
    price: 22.99,
    rating: 4.1,
    ratingCount: 22340,
    images: [
      "https://tse1.mm.bing.net/th/id/OIP.sMLbg9QLb0X3IWWlOb9CeAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      "https://tse2.mm.bing.net/th/id/OIP.o5ZzObD_n4gGRlwDboeFIgHaHa?pid=ImgDet&w=474&h=474&rs=1&o=7&rm=3",
    ],
    description:
      "A lightweight vitamin C serum for a brighter, more even-looking complexion. Layers well under sunscreen and makeup.",
    tags: ["skincare"],
  },
  {
    id: "p-bottle",
    title: "SteelFlow Water Bottle (1L, Insulated)",
    brand: "SteelFlow",
    category: "sports",
    price: 19.5,
    rating: 4.7,
    ratingCount: 7120,
    images: [
      "https://m.media-amazon.com/images/I/61iRrSatQJL._AC_.jpg",
      "https://media.istockphoto.com/id/1264316581/photo/a-reusable-stainless-steel-water-bottle.jpg?s=1024x1024&w=is&k=20&c=I3gbfo5wIgMbYhNThjpC47N8k62DMUGKGGa0oXsXBHA=",
    ],
    description:
      "Double-wall insulation keeps drinks cold for hours. Minimal design, sturdy build, and leak-resistant lid.",
    tags: ["fitness", "hydration"],
  },
  {
    id: "p-book",
    title: "Atomic Habits (Paperback)",
    brand: "Avery",
    category: "books",
    price: 12.99,
    rating: 4.8,
    ratingCount: 441200,
    images: [
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "An easy & proven way to build good habits and break bad ones. Practical framework with memorable examples.",
    tags: ["self-help"],
  },
];
