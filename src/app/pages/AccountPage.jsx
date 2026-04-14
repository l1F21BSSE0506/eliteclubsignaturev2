import { Link } from "react-router";
import { User, ShoppingBag, Heart, MapPin, Shield } from "lucide-react";
import { useCart } from "../context/CartContext";

const featureCards = [
  {
    icon: ShoppingBag,
    title: "Orders",
    description: "Connect this area to real order history and returns later."
  },
  {
    icon: Heart,
    title: "Wishlist",
    description: "Persisted locally now and ready for authenticated syncing later."
  },
  {
    icon: MapPin,
    title: "Addresses",
    description: "Prepared for shipping address management in a future backend."
  },
  {
    icon: Shield,
    title: "Security",
    description: "Ready for login, password reset, and profile protection flows."
  }
];

const AccountPage = () => {
  const { cartCount, state } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#fdf6ec] text-[#C9A96E] flex items-center justify-center">
              <User size={28} />
            </div>
            <div>
              <p className="text-[#C9A96E] text-xs font-bold tracking-[0.35em] uppercase mb-1">
                Customer Area
              </p>
              <h1 className="text-3xl font-black text-[#1a1a2e]">
                My Account
              </h1>
              <p className="text-gray-500 mt-1">
                Frontend account shell ready for future authentication and customer APIs.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid lg:grid-cols-[320px_1fr] gap-8">
        <aside className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-black text-[#1a1a2e] mb-5">Quick Snapshot</h2>
          <div className="space-y-4">
            <div className="rounded-xl bg-gray-50 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                Cart Items
              </p>
              <p className="text-xl font-black text-[#1a1a2e]">{cartCount}</p>
            </div>
            <div className="rounded-xl bg-gray-50 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                Wishlist Items
              </p>
              <p className="text-xl font-black text-[#1a1a2e]">
                {state.wishlist.length}
              </p>
            </div>
            <Link
              to="/track"
              className="inline-flex items-center justify-center w-full bg-[#1a1a2e] text-white py-3 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#C9A96E] transition-colors"
            >
              Track Latest Order
            </Link>
          </div>
        </aside>

        <section className="grid sm:grid-cols-2 gap-5">
          {featureCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6"
            >
              <div className="w-11 h-11 rounded-full bg-[#fdf6ec] text-[#C9A96E] flex items-center justify-center mb-4">
                <card.icon size={20} />
              </div>
              <h3 className="font-bold text-[#1a1a2e] mb-2">{card.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export { AccountPage };
