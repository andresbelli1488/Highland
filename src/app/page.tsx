import Link from "next/link";

const featuredProducts = [
  {
    id: 1,
    name: "Lion's Mane",
    emoji: "🦁",
    description: "Cascading white clusters with a delicate seafood-like flavor. Great for cognitive health.",
    price: 18,
    unit: "per lb",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Oyster Mushrooms",
    emoji: "🌊",
    description: "Velvety, mild, and versatile. Perfect for stir-fries, soups, and pastas.",
    price: 12,
    unit: "per lb",
    badge: "Fresh Pick",
  },
  {
    id: 3,
    name: "Shiitake",
    emoji: "🍂",
    description: "Rich, smoky umami flavor. A staple of Asian cuisine and immune-boosting properties.",
    price: 14,
    unit: "per lb",
    badge: null,
  },
  {
    id: 4,
    name: "Reishi",
    emoji: "🌿",
    description: "The 'mushroom of immortality'. Bitter, woody, and packed with adaptogens.",
    price: 28,
    unit: "per lb",
    badge: "Medicinal",
  },
];

const testimonials = [
  {
    quote: "The freshest mushrooms I've ever tasted. My farmers market customers can't get enough of them!",
    author: "Maria S.",
    role: "Local Chef",
  },
  {
    quote: "Highland Mushrooms changed how I cook. The lion's mane is absolutely incredible — meaty and delicious.",
    author: "James T.",
    role: "Home Cook",
  },
  {
    quote: "Fast delivery and always fresh. I've been a weekly subscriber for over a year now.",
    author: "Chen L.",
    role: "Wellness Enthusiast",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1a2e22] text-white">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 50%, #4a7c59 0%, transparent 60%), radial-gradient(circle at 75% 20%, #2d5a3d 0%, transparent 50%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-36 text-center">
          <p className="inline-block bg-[#4a7c59]/30 border border-[#4a7c59] text-[#a8d5b0] text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            Grown in the Pacific Northwest
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Farm-Fresh Mushrooms,{" "}
            <span className="text-[#7ec89a]">Straight to Your Table</span>
          </h1>
          <p className="text-lg md:text-xl text-[#a0c4a8] max-w-2xl mx-auto mb-10">
            Highland Mushrooms grows over a dozen varieties of gourmet and medicinal mushrooms
            using sustainable, eco-friendly practices. Order weekly CSA boxes or individual varieties.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-[#4a7c59] hover:bg-[#5a9a6e] text-white font-bold px-8 py-3.5 rounded-full transition-colors text-sm shadow-lg"
            >
              Shop All Mushrooms
            </Link>
            <Link
              href="/about"
              className="bg-transparent border-2 border-[#4a7c59] hover:border-[#7ec89a] text-[#7ec89a] font-bold px-8 py-3.5 rounded-full transition-colors text-sm"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#f0ebe0] border-y border-[#e2d9c5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "12+", label: "Mushroom Varieties" },
            { value: "100%", label: "Pesticide-Free" },
            { value: "500+", label: "Happy Customers" },
            { value: "2-Day", label: "Fresh Delivery" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-extrabold text-[#2d5a3d]">{stat.value}</p>
              <p className="text-sm text-[#666] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e22] mb-3">Featured Varieties</h2>
          <p className="text-[#666] max-w-xl mx-auto">
            Each batch is harvested at peak freshness and shipped within 24 hours.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl border border-[#e2d9c5] overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <div className="bg-[#f0ebe0] h-40 flex items-center justify-center text-6xl">
                {product.emoji}
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-[#1a2e22]">{product.name}</h3>
                  {product.badge && (
                    <span className="text-xs bg-[#e8f5ec] text-[#2d5a3d] font-semibold px-2 py-0.5 rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#666] leading-relaxed mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#4a7c59]">
                    ${product.price}{" "}
                    <span className="text-xs font-normal text-[#999]">{product.unit}</span>
                  </span>
                  <Link
                    href="/products"
                    className="text-xs bg-[#4a7c59] hover:bg-[#2d5a3d] text-white px-3 py-1.5 rounded-full transition-colors font-semibold"
                  >
                    Add to Cart
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-block border-2 border-[#4a7c59] text-[#4a7c59] hover:bg-[#4a7c59] hover:text-white font-bold px-8 py-3 rounded-full transition-colors text-sm"
          >
            View All Products →
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#1a2e22] text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">How It Works</h2>
            <p className="text-[#a0c4a8]">From our highland farm to your kitchen in three simple steps.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Choose Your Mushrooms",
                description:
                  "Browse our selection of fresh gourmet and medicinal mushrooms. Mix and match or subscribe for weekly variety boxes.",
              },
              {
                step: "02",
                title: "We Harvest & Pack",
                description:
                  "Your order triggers a same-day harvest. We pack with eco-friendly materials to ensure freshness in transit.",
              },
              {
                step: "03",
                title: "Delivered to Your Door",
                description:
                  "Receive your fresh mushrooms within 1–2 days. Most orders arrive within 24 hours of harvest.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-[#4a7c59] flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-[#a0c4a8] text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e22] mb-3">What Our Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white border border-[#e2d9c5] rounded-2xl p-6 shadow-sm">
              <p className="text-[#2d5a3d] text-3xl mb-3">❝</p>
              <p className="text-[#444] text-sm leading-relaxed mb-4">{t.quote}</p>
              <div>
                <p className="font-semibold text-[#1a2e22] text-sm">{t.author}</p>
                <p className="text-xs text-[#888]">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#4a7c59] text-white py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Taste the Difference?</h2>
          <p className="text-[#d0edd8] mb-8">
            Join hundreds of chefs and home cooks who get weekly fresh mushrooms delivered straight from our highland farm.
          </p>
          <Link
            href="/contact"
            className="bg-white text-[#2d5a3d] font-bold px-8 py-3.5 rounded-full hover:bg-[#f0ebe0] transition-colors text-sm inline-block"
          >
            Subscribe to Weekly Box
          </Link>
        </div>
      </section>
    </>
  );
}
