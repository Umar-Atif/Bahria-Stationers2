import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Institutions from "./pages/Institutions";
import Institution from "./pages/Institution";
import ClassPage from "./pages/ClassPage";
import ProductDetails from "./pages/ProductDetails";
import CartDrawer from "./components/CartDrawer";
import Stationery from "./pages/Stationery";
import Checkout from "./pages/Checkout";

import { CartProvider } from "./context/CartContext";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />

        <div className="flex min-h-screen flex-col">
          <Navbar />
          <CartDrawer />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/institutions" element={<Institutions />} />
              <Route path="/institution/:slug" element={<Institution />} />
              <Route path="/institution/:institutionSlug/:classSlug" element={<ClassPage />} />
              <Route path="/product/:type/:id" element={<ProductDetails />} />
              <Route path="/stationery" element={<Stationery />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
