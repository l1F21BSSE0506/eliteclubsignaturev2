import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { HomePage } from "./pages/HomePage";
import { ProductListingPage } from "./pages/ProductListingPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { WishlistPage } from "./pages/WishlistPage";
import { AccountPage } from "./pages/AccountPage";
import { TrackOrderPage } from "./pages/TrackOrderPage";
import { InfoPage } from "./pages/InfoPage";
const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "category/:category", Component: ProductListingPage },
      { path: "product/:id", Component: ProductDetailPage },
      { path: "cart", Component: CartPage },
      { path: "search", Component: ProductListingPage },
      { path: "wishlist", Component: WishlistPage },
      { path: "account", Component: AccountPage },
      { path: "track", Component: TrackOrderPage },
      { path: "about", Component: InfoPage },
      { path: "careers", Component: InfoPage },
      { path: "stores", Component: InfoPage },
      { path: "blog", Component: InfoPage },
      { path: "press", Component: InfoPage },
      { path: "faq", Component: InfoPage },
      { path: "size-guide", Component: InfoPage },
      { path: "shipping", Component: InfoPage },
      { path: "returns", Component: InfoPage },
      { path: "privacy", Component: InfoPage },
      { path: "terms", Component: InfoPage },
      { path: "*", Component: NotFoundPage }
    ]
  },
  {
    path: "/checkout",
    Component: CheckoutPage
  }
]);
export {
  router
};
