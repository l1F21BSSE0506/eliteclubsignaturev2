import { useEffect } from "react";
import { HeroSlider } from "../components/home/HeroSlider";
import { CategorySection } from "../components/home/CategorySection";
import { FeaturedCollection } from "../components/home/FeaturedCollection";
import { PromoBanner } from "../components/home/PromoBanner";
import { Testimonials } from "../components/home/Testimonials";
import { Newsletter } from "../components/home/Newsletter";
import { motion } from "motion/react";
import { Link } from "react-router";
import { Truck, RotateCcw, Shield, Headphones } from "lucide-react";
const trustFeatures = [
  { icon: Truck, title: "Free Delivery", desc: "On orders over PKR 3,000" },
  { icon: RotateCcw, title: "Easy Returns", desc: "Within 7 days" },
  { icon: Shield, title: "Secure Checkout", desc: "100% safe & secure" },
  { icon: Headphones, title: "24/7 Support", desc: "Always here to help" }
];
const HomePage = () => {
  useEffect(() => {
    document.title = "Elite Club Signature — Pakistan's Premium Fashion Brand";
  }, []);
  return <main>
      {
    /* Hero Slider */
  }
      <HeroSlider />

      {
    /* Trust Features */
  }
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {trustFeatures.map((f, idx) => <motion.div
    key={f.title}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: idx * 0.08 }}
    className="flex items-center gap-3 py-3"
  >
                <div className="w-10 h-10 rounded-full bg-[#fdf6ec] flex items-center justify-center flex-shrink-0">
                  <f.icon size={18} className="text-[#C9A96E]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1a1a2e]">{f.title}</p>
                  <p className="text-xs text-gray-500">{f.desc}</p>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>

      {
    /* Categories */
  }
      <CategorySection />

      {
    /* Promo Banners */
  }
      <PromoBanner />

      {
    /* Featured Collection */
  }
      <FeaturedCollection />

      {
    /* Brand Story Banner */
  }
      <section className="py-16 lg:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
  >
              <p className="text-[#C9A96E] text-xs font-bold tracking-[0.4em] uppercase mb-4">
                Our Story
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] leading-tight mb-6">
                Fashion That Tells
                <br />
                <span className="text-[#C9A96E]">Your Story</span>
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Since 2015, Elite Club Signature has been Pakistan's most trusted name in
                premium clothing. We believe every woman, man, and child deserves
                to look extraordinary — without compromising on quality or comfort.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                From the finest lawns of summer to the warmest khaddar of winter,
                our collections are thoughtfully crafted to celebrate the beauty
                of Pakistani fashion with a modern twist.
              </p>
              <div className="flex items-center gap-8 mb-8">
                {[
    { value: "10+", label: "Years of Excellence" },
    { value: "500+", label: "Unique Designs" },
    { value: "50K+", label: "Happy Customers" }
  ].map((stat) => <div key={stat.label}>
                    <div className="text-2xl font-black text-[#C9A96E]">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {stat.label}
                    </div>
                  </div>)}
              </div>
              <Link
    to="/about"
    className="inline-flex items-center gap-2 bg-[#1a1a2e] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#C9A96E] transition-colors"
  >
                Learn Our Story
              </Link>
            </motion.div>

            <motion.div
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.2 }}
    className="relative"
  >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
                <img
    src="https://images.unsplash.com/photo-1769981653696-5ce5a59263bf?w=700&q=85"
    alt="Elite Club Signature Store"
    className="w-full h-full object-cover"
  />
              </div>
              {
    /* Floating card */
  }
              <div className="absolute -bottom-4 -left-4 bg-[#C9A96E] text-white rounded-2xl p-5 shadow-xl">
                <div className="text-2xl font-black">10+ Years</div>
                <div className="text-xs opacity-80 mt-1">of Premium Fashion</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {
    /* Testimonials */
  }
      <Testimonials />

      {
    /* Newsletter */
  }
      <Newsletter />
    </main>;
};
export {
  HomePage
};
