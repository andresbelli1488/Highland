import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Highland Mushrooms",
  description: "Learn about Highland Mushrooms — our farm, our mission, and our passion for sustainably grown gourmet and medicinal mushrooms.",
};

const values = [
  {
    emoji: "🌱",
    title: "Sustainability First",
    description:
      "We grow on sterilized sawdust blocks using locally sourced wood waste. Zero synthetic inputs, minimal water use, and fully compostable waste.",
  },
  {
    emoji: "🔬",
    title: "Science-Backed Cultivation",
    description:
      "Our team maintains a clean-room lab for culture isolation and strain development, ensuring consistent yields and superior quality.",
  },
  {
    emoji: "🤝",
    title: "Community Rooted",
    description:
      "We partner with local chefs, farmers markets, and wellness practitioners to bring the best mushrooms to our community.",
  },
  {
    emoji: "🏔️",
    title: "Highland Heritage",
    description:
      "Inspired by the rich mycological diversity of the Pacific Northwest highlands, we bring that terroir to every bag we ship.",
  },
];

const team = [
  {
    name: "Alex Rivera",
    role: "Founder & Head Grower",
    emoji: "👨‍🌾",
    bio: "A former biologist who traded the lab bench for growing blocks. Alex has been cultivating mushrooms for over 12 years and holds a BS in Mycology.",
  },
  {
    name: "Jordan Lee",
    role: "Operations & Fulfillment",
    emoji: "📦",
    bio: "Jordan ensures every order is harvested, packed, and shipped with care. Former logistics manager with a passion for sustainable supply chains.",
  },
  {
    name: "Sam Torres",
    role: "Lab Technician",
    emoji: "🔬",
    bio: "Sam manages our culture library and R&D pipeline. Always experimenting with new strains and cultivation techniques.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1a2e22] text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Story</h1>
          <p className="text-[#a0c4a8] max-w-2xl mx-auto text-lg">
            From a spare bedroom grow tent to a fully operational farm — discover how Highland
            Mushrooms grew out of a deep love for fungi and sustainable agriculture.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#1a2e22] mb-5">How It All Started</h2>
            <div className="space-y-4 text-[#444] leading-relaxed">
              <p>
                In 2018, founder Alex Rivera started experimenting with oyster mushrooms in a
                spare bedroom closet. What began as a weekend hobby quickly became an obsession —
                and within two years, an entirely new way of life.
              </p>
              <p>
                After leaving a career in biological research, Alex invested in a 2,000 sq. ft.
                grow facility in the Pacific Northwest foothills. Surrounded by old-growth forests
                and pristine mountain air, the location couldn&apos;t be more perfect for growing
                world-class mushrooms.
              </p>
              <p>
                Today, Highland Mushrooms operates five fully climate-controlled grow rooms, a
                clean-room culture lab, and ships fresh mushrooms to customers across the region
                every week.
              </p>
            </div>
            <Link
              href="/products"
              className="mt-8 inline-block bg-[#4a7c59] text-white font-bold px-6 py-3 rounded-full hover:bg-[#2d5a3d] transition-colors text-sm"
            >
              Shop Our Mushrooms →
            </Link>
          </div>
          <div className="bg-[#f0ebe0] rounded-3xl p-10 text-center">
            <div className="text-8xl mb-4">🏔️</div>
            <h3 className="font-bold text-[#1a2e22] text-xl mb-2">Pacific Northwest Highlands</h3>
            <p className="text-[#666] text-sm">
              Our farm sits at 1,200 ft elevation, nestled between old-growth firs and mountain
              streams. The cool, humid climate is ideal for year-round mushroom cultivation.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 text-center">
              <div className="bg-white rounded-xl p-3">
                <p className="text-2xl font-bold text-[#2d5a3d]">2018</p>
                <p className="text-xs text-[#888]">Founded</p>
              </div>
              <div className="bg-white rounded-xl p-3">
                <p className="text-2xl font-bold text-[#2d5a3d]">12+</p>
                <p className="text-xs text-[#888]">Varieties</p>
              </div>
              <div className="bg-white rounded-xl p-3">
                <p className="text-2xl font-bold text-[#2d5a3d]">500+</p>
                <p className="text-xs text-[#888]">Customers</p>
              </div>
              <div className="bg-white rounded-xl p-3">
                <p className="text-2xl font-bold text-[#2d5a3d]">5</p>
                <p className="text-xs text-[#888]">Grow Rooms</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#1a2e22] text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">What We Stand For</h2>
            <p className="text-[#a0c4a8]">Our values guide every grow cycle, every harvest, every shipment.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-[#2d5a3d]/40 rounded-2xl p-6">
                <div className="text-4xl mb-3">{v.emoji}</div>
                <h3 className="font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-[#a0c4a8] text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2e22] mb-3">Meet the Team</h2>
          <p className="text-[#666]">The passionate growers behind every batch.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.name} className="text-center bg-white border border-[#e2d9c5] rounded-2xl p-8">
              <div className="text-6xl mb-4">{member.emoji}</div>
              <h3 className="font-bold text-[#1a2e22] text-lg">{member.name}</h3>
              <p className="text-[#4a7c59] text-sm font-medium mb-3">{member.role}</p>
              <p className="text-[#555] text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Farming Process */}
      <section className="bg-[#f0ebe0] border-y border-[#e2d9c5] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1a2e22] mb-3">Our Farming Process</h2>
            <p className="text-[#666] max-w-xl mx-auto">
              Every mushroom goes through a careful, science-driven process before reaching your plate.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-center">
            {[
              { emoji: "🧫", label: "Culture Isolation" },
              { emoji: "🌾", label: "Substrate Prep" },
              { emoji: "💉", label: "Inoculation" },
              { emoji: "🌡️", label: "Climate Control" },
              { emoji: "🍄", label: "Fresh Harvest" },
            ].map((step, i) => (
              <div key={step.label} className="flex flex-col items-center">
                <div className="relative">
                  <div className="w-16 h-16 bg-white rounded-full border-2 border-[#4a7c59] flex items-center justify-center text-3xl shadow-sm">
                    {step.emoji}
                  </div>
                  {i < 4 && (
                    <div className="hidden md:block absolute top-1/2 left-full w-full h-0.5 bg-[#4a7c59]/30 -translate-y-1/2" />
                  )}
                </div>
                <p className="mt-3 text-sm font-semibold text-[#1a2e22]">{step.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-[#1a2e22] mb-4">Want to Visit the Farm?</h2>
          <p className="text-[#555] mb-6">
            We occasionally offer farm tours and workshops. Get in touch to learn about upcoming events.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#4a7c59] text-white font-bold px-8 py-3 rounded-full hover:bg-[#2d5a3d] transition-colors text-sm"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
