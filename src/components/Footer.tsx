import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1a2e22] text-[#c8d9c2] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🍄</span>
              <span className="font-bold text-white text-lg">Highland Mushrooms</span>
            </div>
            <p className="text-sm text-[#a0b89a] leading-relaxed">
              Sustainably grown gourmet &amp; medicinal mushrooms from the Pacific Northwest highlands.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "Shop" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get In Touch</h3>
            <ul className="space-y-2 text-sm text-[#a0b89a]">
              <li>📍 Pacific Northwest Highlands</li>
              <li>
                <a href="mailto:hello@highlandmushrooms.com" className="hover:text-white transition-colors">
                  📧 hello@highlandmushrooms.com
                </a>
              </li>
              <li>
                <a href="tel:+15551234567" className="hover:text-white transition-colors">
                  📞 (555) 123-4567
                </a>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a
                href="https://instagram.com/highlandmushrooms"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#2d5a3d] flex items-center justify-center hover:bg-[#4a7c59] transition-colors text-sm"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="https://facebook.com/highlandmushrooms"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#2d5a3d] flex items-center justify-center hover:bg-[#4a7c59] transition-colors text-sm"
                aria-label="Facebook"
              >
                FB
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2d5a3d] mt-10 pt-6 text-center text-xs text-[#6b8f65]">
          <p>&copy; {new Date().getFullYear()} Highland Mushrooms. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
