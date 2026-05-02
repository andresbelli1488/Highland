import { NextResponse } from "next/server";

const products = [
  {
    id: 1,
    name: "Lion's Mane",
    slug: "lions-mane",
    category: "gourmet",
    emoji: "🦁",
    description:
      "Cascading white clusters resembling a lion's mane. Mild, seafood-like flavor — often compared to crab or lobster.",
    price: 18,
    unit: "per lb",
    inStock: true,
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Oyster Mushrooms",
    slug: "oyster-mushrooms",
    category: "gourmet",
    emoji: "🌊",
    description: "Velvety, mild, and versatile. Available in grey, pink, and gold varieties.",
    price: 12,
    unit: "per lb",
    inStock: true,
    badge: "Fresh Pick",
  },
  {
    id: 3,
    name: "Shiitake",
    slug: "shiitake",
    category: "gourmet",
    emoji: "🍂",
    description: "Rich, smoky umami flavor. Available fresh or dried.",
    price: 14,
    unit: "per lb",
    inStock: true,
    badge: null,
  },
  {
    id: 4,
    name: "Reishi",
    slug: "reishi",
    category: "medicinal",
    emoji: "🌿",
    description: "The 'mushroom of immortality'. Dried fruiting body for teas and tinctures.",
    price: 28,
    unit: "per lb",
    inStock: true,
    badge: "Medicinal",
  },
  {
    id: 5,
    name: "Chestnut Mushrooms",
    slug: "chestnut-mushrooms",
    category: "gourmet",
    emoji: "🌰",
    description: "Firm, nutty, and slightly sweet with beautiful brown caps.",
    price: 16,
    unit: "per lb",
    inStock: true,
    badge: null,
  },
  {
    id: 6,
    name: "Turkey Tail",
    slug: "turkey-tail",
    category: "medicinal",
    emoji: "🦃",
    description: "Rich in polysaccharides and beta-glucans. Best as tea or tincture.",
    price: 22,
    unit: "per lb",
    inStock: true,
    badge: "Medicinal",
  },
  {
    id: 7,
    name: "Maitake (Hen of the Woods)",
    slug: "maitake",
    category: "gourmet",
    emoji: "🍃",
    description: "Feathery, overlapping clusters with an earthy, woodsy aroma.",
    price: 20,
    unit: "per lb",
    inStock: false,
    badge: null,
  },
  {
    id: 8,
    name: "Mushroom CSA Box",
    slug: "csa-box",
    category: "subscription",
    emoji: "📦",
    description: "Weekly subscription box with 2–3 lbs of mixed seasonal mushrooms.",
    price: 38,
    unit: "per week",
    inStock: true,
    badge: "Subscribe",
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  const filtered = category
    ? products.filter((p) => p.category === category.toLowerCase())
    : products;

  return NextResponse.json({ products: filtered, total: filtered.length });
}
