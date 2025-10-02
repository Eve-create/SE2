import { Routes, Route } from "react-router-dom"
import LoginRegister from "./Pages/LoginRegister"
import Home from "./Pages/Home"
import Products from "./Pages/Products"
import Donation from "./Components/Donation"
import CulturalVideos from "./Pages/CulturalVideos"
import CulturalImages from "./Pages/CulturalImages"
import DonationPayment from "./Pages/DonationPayment"
import DonationHistory from "./Pages/DonationHistory"
import ProductDetails from "./Pages/ProductDetails";
import { AddToCartProvider } from "./Components/AddToCart"
import Cart from "./Components/Cart";
import Checkout from "./Components/Checkout";
import Story from "./Components/Story"


export default function App() {
  return (
    <AddToCartProvider>
      <Routes>
        <Route path="/" element={<LoginRegister />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cultural-videos" element={<CulturalVideos />} />
        <Route path="/cultural-images" element={<CulturalImages />} />
        <Route path="/donation" element={<Donation />} />
        <Route path="/donation-payment" element={<DonationPayment />} />
        <Route path="/donation-history" element={<DonationHistory />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/about" element={<Story/>} />
      </Routes>
    </AddToCartProvider>
  )
}
