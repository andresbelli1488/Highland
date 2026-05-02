import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shop Mushrooms | Highland Mushrooms",
  description: "Browse our full selection of fresh gourmet and medicinal mushrooms. Order online for fast delivery.",
};

const products = [
  {
    id: 1,
    name: "Lion's Mane",
    emoji: "🦁",
    category: "gourmet",
    description:
      "Cascading white clusters resembling a lion's mane. Mild, seafood-like flavor — often compared to crab or lobster. Prized for potential cognitive and nerve-support benefits.",
    price: 18,
    unit: "per lb",
    badge: "Bestseller",
    inStock: true,
    details: ["Fresh, next-day harvest", "Ships in eco-packaging", "Best sautéed or pan-fried"],
  },
  {
    id: 2,
    name: "Oyster Mushrooms",
    emoji: "🌊",
    category: "gourmet",
    description:
      "Available in grey, pink, and gold. Velvety texture with a mild, sweet flavor profile. Incredibly versatile — stir-fries, pastas, soups, or simply sautéed in butter.",
    price: 12,
    unit: "per lb",
    badge: "Fresh Pick",
    inStock: true,
    details: ["Three color varieties available", "Very fast grower — extremely fresh", "Great for beginners"],
  },
  {
    id: 3,
    name: "Shiitake",
    emoji: "🍂",
    category: "gourmet",
    description:
      "The classic gourmet mushroom. Deep, rich umami flavor with a meaty texture. Packed with lentinan for immune support. Available fresh or dried.",
    price: 14,
    unit: "per lb",
    badge: null,
    inStock: true,
    details: ["Available fresh or dried", "Rich umami flavor", "Widely used in Asian cuisine"],
  },
  {
    id: 4,
    name: "Reishi",
    emoji: "🌿",
    category: "medicinal",
    description:
      "The 'mushroom of immortality' used in Traditional Chinese Medicine for over 2,000 years. Woody and bitter — best consumed as tea or tincture. Renowned adaptogen.",
    price: 28,
    unit: "per lb",
    badge: "Medicinal",
    inStock: true,
    details: ["Best as tea or extract", "Adaptogenic properties", "Dried & whole fruiting body"],
  },
  {
    id: 5,
    name: "Chestnut Mushrooms",
    emoji: "🌰",
    category: "gourmet",
    description:
      "Firm, nutty, and slightly sweet with beautiful brown caps. Great roasted, grilled, or in earthy pasta dishes. One of our most underrated varieties.",
    price: 16,
    unit: "per lb",
    badge: null,
    inStock: true,
    details: ["Firm texture holds up well when cooked", "Mild nutty flavor", "Beautiful brown caps"],
  },
  {
    id: 6,
    name: "Turkey Tail",
    emoji: "🦃",
    category: "medicinal",
    description:
      "Colorful, fan-shaped mushroom found on forest logs. Rich in polysaccharides and beta-glucans. Often brewed as tea or used in wellness tinctures.",
    price: 22,
    unit: "per lb",
    badge: "Medicinal",
    inStock: true,
    details: ["Powerful immune-support properties", "Brew as tea or tincture", "Dried fruiting body"],
  },
  {
    id: 7,
    name: "Maitake (Hen of the Woods)",
    emoji: "🍃",
    category: "gourmet",
    description:
      "Feathery, overlapping clusters with an earthy, woodsy aroma. Incredible roasted in the oven with olive oil. Also known as 'Dancing Mushroom' in Japan.",
    price: 20,
    unit: "per lb",
    badge: null,
    inStock: false,
    details: ["Seasonal availability", "Incredible roasted whole", "Earthy, complex flavor"],
  },
  {
    id: 8,
    name: "Mushroom CSA Box",
    emoji: "📦",
    category: "subscription",
    description:
      "Weekly subscription box with 2–3 lbs of mixed seasonal mushrooms. Includes a recipe card and growing tips. Perfect for adventurous home cooks and chefs.",
    price: 38,
    unit: "per week",
    badge: "Subscribe",
    inStock: true,
    details: ["2–3 lbs of seasonal varieties", "Includes recipe card", "Cancel anytime"],
  },
];

const categories = ["All", "Gourmet", "Medicinal", "Subscription"];

export default function ProductsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#1a2e22] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Mushrooms</h1>
          <p className="text-[#a0c4a8] max-w-xl mx-auto">
            Grown with love, harvested fresh, and shipped directly to your door. All varieties are
            grown without pesticides or synthetic inputs.
          </p>
        </div>
      </section>

      {/* Filter Tabs (visual only — static rendering) */}
      <section className="bg-[#f0ebe0] border-b border-[#e2d9c5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span
              key={cat}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                cat === "All"
                  ? "bg-[#4a7c59] text-white border-[#4a7c59]"
                  : "bg-white text-[#555] border-[#e2d9c5] hover:border-[#4a7c59] hover:text-[#4a7c59]"
              }`}
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className={`bg-white rounded-2xl border border-[#e2d9c5] overflow-hidden flex flex-col ${
                !product.inStock ? "opacity-70" : "hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              }`}
            >
              <div className="bg-[#f0ebe0] h-44 flex items-center justify-center text-7xl relative">
                {product.emoji}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                    <span className="bg-[#888] text-white text-xs font-bold px-3 py-1 rounded-full">
                      Out of Season
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-bold text-[#1a2e22] leading-tight">{product.name}</h3>
                  {product.badge && (
                    <span className="ml-2 shrink-0 text-xs bg-[#e8f5ec] text-[#2d5a3d] font-semibold px-2 py-0.5 rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>
                <span className="text-xs text-[#888] mb-3 capitalize">{product.category}</span>
                <p className="text-xs text-[#555] leading-relaxed mb-3 flex-1">{product.description}</p>
                <ul className="mb-4 space-y-1">
                  {product.details.map((d) => (
                    <li key={d} className="flex items-center gap-1.5 text-xs text-[#666]">
                      <span className="text-[#4a7c59]">✓</span> {d}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between mt-auto">
                  <span className="font-bold text-[#4a7c59] text-base">
                    ${product.price}{" "}
                    <span className="text-xs font-normal text-[#999]">{product.unit}</span>
                  </span>
                  {product.inStock ? (
                    <button className="text-xs bg-[#4a7c59] hover:bg-[#2d5a3d] text-white px-4 py-2 rounded-full transition-colors font-semibold">
                      Add to Cart
                    </button>
                  ) : (
                    <Link
                      href="/contact"
                      className="text-xs border border-[#4a7c59] text-[#4a7c59] px-4 py-2 rounded-full hover:bg-[#4a7c59] hover:text-white transition-colors font-semibold"
                    >
                      Notify Me
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bulk / Wholesale Banner */}
      <section className="bg-[#f0ebe0] border-t border-[#e2d9c5] py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-[#1a2e22] mb-3">Restaurants & Wholesale</h2>
          <p className="text-[#555] mb-6">
            We supply local restaurants, farmers markets, and grocery stores with bulk quantities.
            Contact us for wholesale pricing and custom harvest schedules.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#2d5a3d] text-white font-bold px-8 py-3 rounded-full hover:bg-[#1a2e22] transition-colors text-sm"
          >
            Inquire About Wholesale
          </Link>
        </div>
      </section>
    </>
  );
}
