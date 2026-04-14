import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle,
  ChevronRight,
  CreditCard,
  Truck,
  Package,
  Shield,
  ArrowLeft,
  MapPin,
  Phone,
  User,
  Mail,
  Building
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { BrandLogo } from "../components/common/BrandLogo";
const CHECKOUT_DRAFT_KEY = "lama-retail-checkout-draft";
const LAST_ORDER_KEY = "lama-retail-last-order";
function getStoredCheckoutDraft() {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = localStorage.getItem(CHECKOUT_DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
const steps = [
  { id: "info", label: "Information", icon: User },
  { id: "shipping", label: "Shipping", icon: Truck },
  { id: "payment", label: "Payment", icon: CreditCard }
];
const pakistanCities = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Sialkot",
  "Gujranwala",
  "Hyderabad",
  "Bahawalpur",
  "Sargodha",
  "Sukkur",
  "Larkana"
];
const CheckoutPage = () => {
  const { state, cartTotal, clearCart } = useCart();
  const { items } = state;
  const navigate = useNavigate();
  const savedDraft = getStoredCheckoutDraft();
  const [step, setStep] = useState("info");
  const [loading, setLoading] = useState(false);
  const [orderId] = useState(`LR-${Date.now().toString().slice(-8)}`);
  const [info, setInfo] = useState(
    savedDraft?.info || {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      province: "",
      postalCode: "",
      saveInfo: false
    }
  );
  const [shippingMethod, setShippingMethod] = useState(savedDraft?.shippingMethod || "standard");
  const [paymentMethod, setPaymentMethod] = useState(savedDraft?.paymentMethod || "cod");
  const [cardInfo, setCardInfo] = useState(
    savedDraft?.cardInfo || {
      number: "",
      name: "",
      expiry: "",
      cvv: ""
    }
  );
  const shipping = shippingMethod === "express" ? 399 : cartTotal >= 3000 ? 0 : 199;
  const total = cartTotal + shipping;

  useEffect(() => {
    document.title = "Checkout - Elite Club Signature";
    if (items.length === 0 && step !== "confirmation") {
      navigate("/cart");
    }
  }, [items, navigate, step]);
  useEffect(() => {
    if (typeof window === "undefined" || step === "confirmation") {
      return;
    }
    localStorage.setItem(
      CHECKOUT_DRAFT_KEY,
      JSON.stringify({
        info,
        shippingMethod,
        paymentMethod,
        cardInfo
      })
    );
  }, [cardInfo, info, paymentMethod, shippingMethod, step]);
  const handleInfoSubmit = (e) => {
    e.preventDefault();
    setStep("shipping");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2e3));
    setLoading(false);
    if (typeof window !== "undefined") {
      localStorage.setItem(
        LAST_ORDER_KEY,
        JSON.stringify({
          id: orderId,
          status: "confirmed",
          createdAt: new Date().toISOString(),
          shippingMethod,
          paymentMethod,
          customer: {
            firstName: info.firstName,
            lastName: info.lastName,
            email: info.email,
            phone: info.phone,
            city: info.city,
            province: info.province
          },
          items: items.map((item) => ({
            productId: item.product.id,
            name: item.product.name,
            quantity: item.quantity,
            size: item.selectedSize,
            color: item.selectedColor,
            lineTotal: item.product.price * item.quantity
          })),
          total
        })
      );
      localStorage.removeItem(CHECKOUT_DRAFT_KEY);
    }
    clearCart();
    setStep("confirmation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const currentStepIdx = steps.findIndex((s) => s.id === step);
  if (step === "confirmation") {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center py-16 px-4">
        <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center shadow-xl"
    >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-black text-[#1a1a2e] mb-2">
            Order Confirmed! 🎉
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Thank you for shopping with Elite Club Signature! Your order has been
            placed successfully.
          </p>
          <div className="bg-gray-50 rounded-2xl p-5 mb-6 text-left">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Order ID</span>
              <span className="font-bold text-[#1a1a2e]">{orderId}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Delivery to</span>
              <span className="font-medium text-[#1a1a2e]">
                {info.city || "Your City"}
              </span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Estimated Delivery</span>
              <span className="font-medium text-[#1a1a2e]">3–5 Business Days</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Amount</span>
              <span className="font-black text-[#C9A96E]">
                PKR {total.toLocaleString()}
              </span>
            </div>
          </div>

          {
      /* Track order steps */
    }
          <div className="flex items-center justify-between mb-8 px-2">
            {[
      { icon: Package, label: "Confirmed" },
      { icon: Building, label: "Processing" },
      { icon: Truck, label: "Shipped" },
      { icon: MapPin, label: "Delivered" }
    ].map((s, idx) => <div key={s.label} className="flex flex-col items-center gap-1">
                <div
      className={`w-10 h-10 rounded-full flex items-center justify-center ${idx === 0 ? "bg-green-100 text-green-500" : "bg-gray-100 text-gray-400"}`}
    >
                  <s.icon size={18} />
                </div>
                <span className="text-xs text-gray-500">{s.label}</span>
              </div>)}
          </div>

          <div className="flex flex-col gap-3">
            <Link
      to="/"
      className="w-full bg-[#1a1a2e] text-white py-4 rounded-full font-bold text-sm hover:bg-[#C9A96E] transition-colors"
    >
              Continue Shopping
            </Link>
            <Link
      to="/track"
      className="w-full border border-gray-200 text-gray-700 py-4 rounded-full font-bold text-sm hover:bg-gray-50 transition-colors"
    >
              Track Order
            </Link>
          </div>
        </motion.div>
      </div>;
  }
  return <div className="min-h-screen bg-gray-50">
      {
    /* Header */
  }
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" aria-label="Elite Club Signature">
              <BrandLogo compact showRightMark={false} textClassName="tracking-[0.12em]" />
            </Link>
            <div className="flex items-center gap-1">
              <Shield size={14} className="text-[#C9A96E]" />
              <span className="text-xs text-gray-500">Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {
    /* Progress Steps */
  }
        <div className="flex items-center justify-center mb-10">
          {steps.map((s, idx) => <React.Fragment key={s.id}>
              <div className="flex flex-col items-center gap-1">
                <div
    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${idx <= currentStepIdx ? "bg-[#1a1a2e] text-white" : "bg-gray-200 text-gray-500"}`}
  >
                  {idx < currentStepIdx ? <CheckCircle size={18} /> : <s.icon size={18} />}
                </div>
                <span
    className={`text-xs font-medium hidden sm:block ${idx <= currentStepIdx ? "text-[#1a1a2e]" : "text-gray-400"}`}
  >
                  {s.label}
                </span>
              </div>
              {idx < steps.length - 1 && <div
    className={`flex-1 h-0.5 mx-2 max-w-24 transition-colors ${idx < currentStepIdx ? "bg-[#1a1a2e]" : "bg-gray-200"}`}
  />}
            </React.Fragment>)}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {
    /* Form */
  }
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {
    /* Step 1: Information */
  }
              {step === "info" && <motion.form
    key="info"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    onSubmit={handleInfoSubmit}
    className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100"
  >
                  <h2 className="text-xl font-black text-[#1a1a2e] mb-6">
                    Contact & Delivery Information
                  </h2>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                        First Name *
                      </label>
                      <input
    type="text"
    required
    value={info.firstName}
    onChange={(e) => setInfo({ ...info, firstName: e.target.value })}
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20"
    placeholder="Ali"
  />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                        Last Name *
                      </label>
                      <input
    type="text"
    required
    value={info.lastName}
    onChange={(e) => setInfo({ ...info, lastName: e.target.value })}
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20"
    placeholder="Khan"
  />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                      <Mail size={11} className="inline mr-1" />
                      Email Address *
                    </label>
                    <input
    type="email"
    required
    value={info.email}
    onChange={(e) => setInfo({ ...info, email: e.target.value })}
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20"
    placeholder="ali.khan@email.com"
  />
                  </div>

                  <div className="mb-4">
                    <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                      <Phone size={11} className="inline mr-1" />
                      Phone Number *
                    </label>
                    <input
    type="tel"
    required
    value={info.phone}
    onChange={(e) => setInfo({ ...info, phone: e.target.value })}
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20"
    placeholder="+92 300 1234567"
  />
                  </div>

                  <div className="mb-4">
                    <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                      <MapPin size={11} className="inline mr-1" />
                      Street Address *
                    </label>
                    <input
    type="text"
    required
    value={info.address}
    onChange={(e) => setInfo({ ...info, address: e.target.value })}
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20"
    placeholder="House #, Street, Area"
  />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                        City *
                      </label>
                      <select
    required
    value={info.city}
    onChange={(e) => setInfo({ ...info, city: e.target.value })}
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E] appearance-none bg-white"
  >
                        <option value="">Select City</option>
                        {pakistanCities.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                        Province *
                      </label>
                      <select
    required
    value={info.province}
    onChange={(e) => setInfo({ ...info, province: e.target.value })}
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E] appearance-none bg-white"
  >
                        <option value="">Select Province</option>
                        {["Punjab", "Sindh", "KPK", "Balochistan", "Islamabad Capital Territory"].map((p) => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                      Postal Code
                    </label>
                    <input
    type="text"
    value={info.postalCode}
    onChange={(e) => setInfo({ ...info, postalCode: e.target.value })}
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20"
    placeholder="54000"
  />
                  </div>

                  <label className="flex items-center gap-3 mb-6 cursor-pointer">
                    <input
    type="checkbox"
    checked={info.saveInfo}
    onChange={(e) => setInfo({ ...info, saveInfo: e.target.checked })}
    className="accent-[#C9A96E] w-4 h-4"
  />
                    <span className="text-sm text-gray-600">
                      Save this information for next time
                    </span>
                  </label>

                  <button
    type="submit"
    className="w-full bg-[#1a1a2e] text-white py-4 rounded-full font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#C9A96E] transition-colors"
  >
                    Continue to Shipping
                    <ChevronRight size={16} />
                  </button>
                </motion.form>}

              {
    /* Step 2: Shipping */
  }
              {step === "shipping" && <motion.form
    key="shipping"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    onSubmit={handleShippingSubmit}
    className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100"
  >
                  <div className="flex items-center gap-3 mb-6">
                    <button
    type="button"
    onClick={() => setStep("info")}
    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
  >
                      <ArrowLeft size={18} />
                    </button>
                    <h2 className="text-xl font-black text-[#1a1a2e]">
                      Shipping Method
                    </h2>
                  </div>

                  <div className="space-y-3 mb-8">
                    {[
    {
      id: "standard",
      label: "Standard Delivery",
      desc: "3\u20135 business days",
      price: shipping === 0 ? "FREE" : `PKR ${shipping}`,
      icon: Truck
    },
    {
      id: "express",
      label: "Express Delivery",
      desc: "1\u20132 business days",
      price: "PKR 399",
      icon: Package
    }
  ].map((method) => <label
    key={method.id}
    className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${shippingMethod === method.id ? "border-[#1a1a2e] bg-[#1a1a2e]/5" : "border-gray-200 hover:border-gray-300"}`}
  >
                        <input
    type="radio"
    name="shipping"
    value={method.id}
    checked={shippingMethod === method.id}
    onChange={() => setShippingMethod(method.id)}
    className="accent-[#1a1a2e]"
  />
                        <div className="w-10 h-10 bg-[#fdf6ec] rounded-full flex items-center justify-center">
                          <method.icon size={18} className="text-[#C9A96E]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-[#1a1a2e] text-sm">
                            {method.label}
                          </p>
                          <p className="text-xs text-gray-500">{method.desc}</p>
                        </div>
                        <span
    className={`font-bold text-sm ${method.price === "FREE" ? "text-green-600" : "text-[#1a1a2e]"}`}
  >
                          {method.price}
                        </span>
                      </label>)}
                  </div>

                  <button
    type="submit"
    className="w-full bg-[#1a1a2e] text-white py-4 rounded-full font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#C9A96E] transition-colors"
  >
                    Continue to Payment
                    <ChevronRight size={16} />
                  </button>
                </motion.form>}

              {
    /* Step 3: Payment */
  }
              {step === "payment" && <motion.form
    key="payment"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    onSubmit={handlePlaceOrder}
    className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100"
  >
                  <div className="flex items-center gap-3 mb-6">
                    <button
    type="button"
    onClick={() => setStep("shipping")}
    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
  >
                      <ArrowLeft size={18} />
                    </button>
                    <h2 className="text-xl font-black text-[#1a1a2e]">
                      Payment Method
                    </h2>
                  </div>

                  <div className="space-y-3 mb-6">
                    {[
    { id: "cod", label: "Cash on Delivery", desc: "Pay when you receive", icon: Package },
    { id: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, etc.", icon: CreditCard },
    { id: "easypaisa", label: "Easypaisa", desc: "Mobile wallet payment", icon: Phone },
    { id: "jazzcash", label: "JazzCash", desc: "Mobile wallet payment", icon: Phone }
  ].map((method) => <label
    key={method.id}
    className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === method.id ? "border-[#1a1a2e] bg-[#1a1a2e]/5" : "border-gray-200 hover:border-gray-300"}`}
  >
                        <input
    type="radio"
    name="payment"
    value={method.id}
    checked={paymentMethod === method.id}
    onChange={() => setPaymentMethod(method.id)}
    className="accent-[#1a1a2e]"
  />
                        <div className="w-10 h-10 bg-[#fdf6ec] rounded-full flex items-center justify-center">
                          <method.icon size={18} className="text-[#C9A96E]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-[#1a1a2e] text-sm">{method.label}</p>
                          <p className="text-xs text-gray-500">{method.desc}</p>
                        </div>
                      </label>)}
                  </div>

                  {
    /* Card Fields */
  }
                  <AnimatePresence>
                    {paymentMethod === "card" && <motion.div
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: "auto" }}
    exit={{ opacity: 0, height: 0 }}
    className="mb-6 space-y-4 overflow-hidden"
  >
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                            Card Number
                          </label>
                          <input
    type="text"
    maxLength={19}
    value={cardInfo.number}
    onChange={(e) => setCardInfo({
      ...cardInfo,
      number: e.target.value.replace(/\D/g, "").replace(/(\d{4})/g, "$1 ").trim()
    })}
    placeholder="1234 5678 9012 3456"
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]"
  />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                            Cardholder Name
                          </label>
                          <input
    type="text"
    value={cardInfo.name}
    onChange={(e) => setCardInfo({ ...cardInfo, name: e.target.value })}
    placeholder="Ali Khan"
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]"
  />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                              Expiry
                            </label>
                            <input
    type="text"
    maxLength={5}
    value={cardInfo.expiry}
    onChange={(e) => setCardInfo({
      ...cardInfo,
      expiry: e.target.value.replace(/\D/g, "").replace(/(\d{2})(\d)/, "$1/$2")
    })}
    placeholder="MM/YY"
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]"
  />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                              CVV
                            </label>
                            <input
    type="text"
    maxLength={3}
    value={cardInfo.cvv}
    onChange={(e) => setCardInfo({
      ...cardInfo,
      cvv: e.target.value.replace(/\D/g, "")
    })}
    placeholder="123"
    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A96E]"
  />
                          </div>
                        </div>
                      </motion.div>}
                  </AnimatePresence>

                  <div className="flex items-center gap-2 mb-6 text-xs text-gray-500 bg-gray-50 rounded-xl p-3">
                    <Shield size={14} className="text-[#C9A96E] flex-shrink-0" />
                    Your payment information is encrypted and secure. We never
                    store your card details.
                  </div>

                  <button
    type="submit"
    disabled={loading}
    className="w-full bg-[#C9A96E] text-white py-4 rounded-full font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#1a1a2e] transition-colors disabled:opacity-70"
  >
                    {loading ? <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing Order...
                      </> : <>
                        <CheckCircle size={16} />
                        Place Order — PKR {total.toLocaleString()}
                      </>}
                  </button>
                </motion.form>}
            </AnimatePresence>
          </div>

          {
    /* Order Summary Sidebar */
  }
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h3 className="font-black text-[#1a1a2e] mb-5">
                Order Summary ({items.length})
              </h3>

              <div className="space-y-4 mb-5">
                {items.map((item) => <div
    key={`${item.product.id}-${item.selectedSize}`}
    className="flex gap-3"
  >
                    <div className="relative w-14 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                      <img
    src={item.product.images[0]}
    alt={item.product.name}
    className="w-full h-full object-cover"
  />
                      <span className="absolute -top-1 -right-1 bg-[#1a1a2e] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#1a1a2e] line-clamp-2">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {item.selectedSize} · {item.selectedColor}
                      </p>
                    </div>
                    <div className="text-xs font-bold text-[#1a1a2e] whitespace-nowrap">
                      PKR {(item.product.price * item.quantity).toLocaleString()}
                    </div>
                  </div>)}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span>PKR {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                    {shipping === 0 ? "FREE" : `PKR ${shipping}`}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="flex justify-between font-black text-[#1a1a2e]">
                  <span>Total</span>
                  <span>PKR {total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export {
  CheckoutPage
};
