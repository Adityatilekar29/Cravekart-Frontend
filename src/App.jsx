import Home from "./Pages/Home";
import About from "./Pages/About";
import Menu from "./Pages/Menu";
import Contact from "./Pages/Contact";
import Category from "./Components/Category";
import Chefs from "./Pages/Chefs";
import Reservation from "./Pages/Reservation";
import Testimonial from "./Pages/Testimonial";
import SignIn from "./Pages/SignIn";
import Signup from "./Pages/Signup";
import ProductDetails from "./Components/ProductDetails";
import Cart from "./Pages/Cart";
import Wishlist from "./Components/Wishlist";
import Checkout from "./Components/Checkout";
import CheckoutPayment from "./Components/CheckoutPayment";
import Profile from "./Pages/Profile";

import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./Pages/ProtectedRoute";


function App() {

  return (
    <>

      <Routes>

        {/* PUBLIC */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<Signup />} />

        {/* PROTECTED */}
        <Route element={<ProtectedRoute />}>

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/category" element={<Category />} />
          <Route path="/chefs" element={<Chefs />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/testimonials" element={<Testimonial />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/checkoutpayment" element={<CheckoutPayment />} />
          <Route path="/profile" element={<Profile />} />

        </Route>

      </Routes>

    </>
  );
}

export default App;