import { useState } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle } from "lucide-react";
const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };
  return <section className="py-16 lg:py-24 bg-gradient-to-br from-[#fdf6ec] to-[#fef9f4]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
          {
    /* Icon */
  }
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#C9A96E]/15 rounded-full mb-6">
            <Send size={28} className="text-[#C9A96E]" />
          </div>

          <p className="text-[#C9A96E] text-xs font-bold tracking-[0.4em] uppercase mb-3">
            Stay Updated
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] mb-4">
            Join Our Fashion Circle
          </h2>
          <p className="text-gray-500 text-sm sm:text-base mb-8 max-w-lg mx-auto">
            Subscribe to our newsletter and be the first to know about new
            collections, exclusive offers, and style tips. Get{" "}
            <span className="text-[#C9A96E] font-semibold">10% OFF</span> your
            first order!
          </p>

          {!submitted ? <form
    onSubmit={handleSubmit}
    className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
  >
              <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
    placeholder="Enter your email address"
    className="flex-1 px-5 py-4 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20 placeholder:text-gray-400"
  />
              <motion.button
    type="submit"
    disabled={loading}
    whileTap={{ scale: 0.97 }}
    className="bg-[#1a1a2e] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#C9A96E] transition-colors disabled:opacity-70 flex items-center justify-center gap-2 whitespace-nowrap"
  >
                {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>
                    Subscribe
                    <Send size={14} />
                  </>}
              </motion.button>
            </form> : <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex items-center justify-center gap-3 bg-green-50 border border-green-200 rounded-2xl px-8 py-5 max-w-md mx-auto"
  >
              <CheckCircle size={24} className="text-green-500 flex-shrink-0" />
              <div className="text-left">
                <p className="font-bold text-green-700 text-sm">
                  You're in! Welcome to the family 🎉
                </p>
                <p className="text-green-600 text-xs mt-0.5">
                  Check your email for your 10% discount code.
                </p>
              </div>
            </motion.div>}

          {
    /* Trust badges */
  }
          <div className="flex items-center justify-center gap-6 mt-8">
            {["No Spam", "Unsubscribe Anytime", "Exclusive Offers"].map((badge) => <span
    key={badge}
    className="text-xs text-gray-400 flex items-center gap-1"
  >
                <span className="text-[#C9A96E]">✓</span> {badge}
              </span>)}
          </div>
        </motion.div>
      </div>
    </section>;
};
export {
  Newsletter
};
