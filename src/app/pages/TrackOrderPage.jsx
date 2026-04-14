import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Search, Package, Truck, CheckCircle2, MapPin } from "lucide-react";

const ORDER_STORAGE_KEY = "lama-retail-last-order";

const statusSteps = [
  { id: "confirmed", label: "Confirmed", icon: CheckCircle2 },
  { id: "processing", label: "Processing", icon: Package },
  { id: "shipped", label: "Shipped", icon: Truck },
  { id: "delivered", label: "Delivered", icon: MapPin }
];

function getStoredOrder() {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = localStorage.getItem(ORDER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const TrackOrderPage = () => {
  const storedOrder = useMemo(() => getStoredOrder(), []);
  const [query, setQuery] = useState(storedOrder?.id || "");
  const [submittedId, setSubmittedId] = useState(storedOrder?.id || "");

  const order =
    storedOrder && submittedId && storedOrder.id.toLowerCase() === submittedId.toLowerCase()
      ? storedOrder
      : null;

  const currentStepIndex = Math.max(
    statusSteps.findIndex((step) => step.id === (order?.status || "confirmed")),
    0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-[#C9A96E] text-xs font-bold tracking-[0.35em] uppercase mb-3">
            Order Tracking
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] mb-4">
            Track Your Order
          </h1>
          <p className="text-gray-600 max-w-2xl">
            This tracking screen already works with the latest placed order in local
            storage and is ready to be connected to a backend order lookup API later.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSubmittedId(query.trim());
          }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 mb-6"
        >
          <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
            Order ID
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Enter your order ID"
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#1a1a2e] text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#C9A96E] transition-colors"
            >
              <Search size={14} />
              Check Status
            </button>
          </div>
        </form>

        {!order ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
            <p className="text-gray-600 mb-5">
              {submittedId
                ? "No matching order was found in the current demo storage."
                : "Enter an order ID or place a checkout order first to see tracking."}
            </p>
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider hover:border-[#1a1a2e] transition-colors"
            >
              Go to Cart
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                    Current Order
                  </p>
                  <h2 className="text-2xl font-black text-[#1a1a2e]">{order.id}</h2>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                    Destination
                  </p>
                  <p className="font-semibold text-[#1a1a2e]">
                    {order.customer?.city || "Pakistan"}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {statusSteps.map((step, index) => (
                  <div key={step.id} className="text-center">
                    <div
                      className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
                        index <= currentStepIndex
                          ? "bg-[#1a1a2e] text-white"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      <step.icon size={18} />
                    </div>
                    <p
                      className={`text-sm font-semibold ${
                        index <= currentStepIndex ? "text-[#1a1a2e]" : "text-gray-400"
                      }`}
                    >
                      {step.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-black text-[#1a1a2e] mb-4">Order Summary</h3>
              <div className="space-y-3">
                {(order.items || []).map((item) => (
                  <div key={`${item.productId}-${item.size}-${item.color}`} className="flex justify-between gap-4 text-sm">
                    <span className="text-gray-600">
                      {item.name} x {item.quantity}
                    </span>
                    <span className="font-semibold text-[#1a1a2e]">
                      PKR {Number(item.lineTotal || 0).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export { TrackOrderPage };
