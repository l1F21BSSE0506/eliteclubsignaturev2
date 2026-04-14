import { Link } from "react-router";
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  Truck,
  RotateCcw,
  Shield
} from "lucide-react";
import { BrandLogo } from "../common/BrandLogo";
const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Store Locator", href: "/stores" },
    { label: "Blog", href: "/blog" },
    { label: "Press", href: "/press" }
  ],
  help: [
    { label: "FAQ", href: "/faq" },
    { label: "Size Guide", href: "/size-guide" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "Return Policy", href: "/returns" },
    { label: "Track Order", href: "/track" }
  ],
  categories: [
    { label: "Women's Collection", href: "/category/women" },
    { label: "Men's Collection", href: "/category/men" },
    { label: "Kids Collection", href: "/category/kids" },
    { label: "Sale Items", href: "/category/sale" },
    { label: "New Arrivals", href: "/category/new" }
  ]
};
const features = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over PKR 3,000" },
  { icon: RotateCcw, title: "Easy Returns", desc: "7-day hassle-free returns" },
  { icon: Shield, title: "Secure Payment", desc: "100% secure transactions" },
  { icon: CreditCard, title: "COD Available", desc: "Cash on delivery nationwide" }
];
const Footer = () => {
  return <footer className="bg-[#1a1a2e] text-white">
      {
    /* Feature Strips */
  }
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => <div key={f.title} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#C9A96E]/20 flex items-center justify-center flex-shrink-0">
                  <f.icon size={22} className="text-[#C9A96E]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-white">{f.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{f.desc}</p>
                </div>
              </div>)}
          </div>
        </div>
      </div>

      {
    /* Main Footer */
  }
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {
    /* Brand */
  }
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block" aria-label="Elite Club Signature">
              <BrandLogo className="border border-white/10" textClassName="tracking-[0.14em]" />
            </Link>
            <p className="mt-4 text-sm text-gray-400 leading-relaxed max-w-xs">
              Pakistan's premier clothing brand crafting timeless fashion since 2015.
              Quality fabrics, stunning designs, and exceptional value.
            </p>
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin size={14} className="text-[#C9A96E] flex-shrink-0" />
                <span>123 Fashion Street, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Phone size={14} className="text-[#C9A96E] flex-shrink-0" />
                <a href="tel:+923001234567" className="hover:text-white transition-colors">
                  +92 300 1234567
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail size={14} className="text-[#C9A96E] flex-shrink-0" />
                <a href="mailto:hello@eliteclub.com" className="hover:text-white transition-colors">
                  hello@eliteclub.com
                </a>
              </div>
            </div>
            {
    /* Social */
  }
            <div className="mt-6 flex items-center gap-3">
              {[
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "Youtube" },
    { icon: Twitter, href: "#", label: "Twitter" }
  ].map((s) => <a
    key={s.label}
    href={s.href}
    aria-label={s.label}
    className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#C9A96E] hover:border-[#C9A96E] transition-all duration-200"
  >
                  <s.icon size={15} />
                </a>)}
            </div>
          </div>

          {
    /* Links */
  }
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-white mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((l) => <li key={l.label}>
                  <Link
    to={l.href}
    className="text-sm text-gray-400 hover:text-[#C9A96E] transition-colors"
  >
                    {l.label}
                  </Link>
                </li>)}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-white mb-5">
              Help
            </h4>
            <ul className="space-y-3">
              {footerLinks.help.map((l) => <li key={l.label}>
                  <Link
    to={l.href}
    className="text-sm text-gray-400 hover:text-[#C9A96E] transition-colors"
  >
                    {l.label}
                  </Link>
                </li>)}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-white mb-5">
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.categories.map((l) => <li key={l.label}>
                  <Link
    to={l.href}
    className="text-sm text-gray-400 hover:text-[#C9A96E] transition-colors"
  >
                    {l.label}
                  </Link>
                </li>)}
            </ul>
          </div>
        </div>
      </div>

      {
    /* Bottom Bar */
  }
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-500 text-center sm:text-left">
              © {(/* @__PURE__ */ new Date()).getFullYear()} Elite Club Signature. All rights reserved. Made with ❤️ in Pakistan.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="text-xs text-gray-500 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-xs text-gray-500 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export {
  Footer
};
