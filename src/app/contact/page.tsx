import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Highland Mushrooms",
  description: "Get in touch with Highland Mushrooms for orders, wholesale inquiries, farm tours, and more.",
};

const contactDetails = [
  {
    emoji: "📍",
    title: "Our Location",
    lines: ["Pacific Northwest Highlands", "Available for farm pickup by appointment"],
  },
  {
    emoji: "📧",
    title: "Email Us",
    lines: ["hello@highlandmushrooms.com", "We respond within 1–2 business days"],
  },
  {
    emoji: "📞",
    title: "Call Us",
    lines: ["(555) 123-4567", "Mon–Fri, 9am–5pm PT"],
  },
  {
    emoji: "📦",
    title: "Delivery Info",
    lines: ["Ships Mon–Thu each week", "Orders placed by Sunday midnight"],
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#1a2e22] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Get in Touch</h1>
          <p className="text-[#a0c4a8] max-w-xl mx-auto">
            Questions about an order, interested in wholesale, or want to visit the farm?
            We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactDetails.map((detail) => (
            <div
              key={detail.title}
              className="bg-white border border-[#e2d9c5] rounded-2xl p-5 text-center"
            >
              <div className="text-3xl mb-2">{detail.emoji}</div>
              <h3 className="font-bold text-[#1a2e22] text-sm mb-1">{detail.title}</h3>
              {detail.lines.map((line) => (
                <p key={line} className="text-xs text-[#666]">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Form */}
          <div className="md:col-span-3 bg-white border border-[#e2d9c5] rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-[#1a2e22] mb-2">Send Us a Message</h2>
            <p className="text-[#666] text-sm mb-6">
              Fill out the form below and we&apos;ll get back to you as soon as possible.
            </p>
            <ContactForm />
          </div>

          {/* Sidebar */}
          <div className="md:col-span-2 space-y-6">
            {/* FAQs */}
            <div className="bg-[#f0ebe0] rounded-2xl p-6">
              <h3 className="font-bold text-[#1a2e22] mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  {
                    q: "How fresh are the mushrooms?",
                    a: "All mushrooms are harvested the same day or day before shipping. Most arrive within 24 hours of harvest.",
                  },
                  {
                    q: "Do you offer subscriptions?",
                    a: "Yes! Our weekly CSA box delivers 2–3 lbs of mixed seasonal mushrooms. Cancel anytime.",
                  },
                  {
                    q: "Can I visit the farm?",
                    a: "We offer occasional farm tours and growing workshops. Contact us to inquire about upcoming dates.",
                  },
                  {
                    q: "Do you ship nationwide?",
                    a: "Currently we ship within the Pacific Northwest. Nationwide shipping is coming soon.",
                  },
                ].map((faq) => (
                  <div key={faq.q} className="border-b border-[#e2d9c5] pb-3 last:border-none last:pb-0">
                    <p className="text-sm font-semibold text-[#1a2e22] mb-1">{faq.q}</p>
                    <p className="text-xs text-[#666] leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="bg-[#1a2e22] rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-3">Follow Our Farm</h3>
              <p className="text-[#a0c4a8] text-sm mb-4">
                See daily harvests, recipes, and behind-the-scenes farm life on social media.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com/highlandmushrooms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-[#4a7c59] hover:bg-[#5a9a6e] text-white text-xs font-semibold py-2 rounded-full transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://facebook.com/highlandmushrooms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-[#2d5a3d] hover:bg-[#4a7c59] text-white text-xs font-semibold py-2 rounded-full transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
