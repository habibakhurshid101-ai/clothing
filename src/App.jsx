import React from "react";
import Navbar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./container/Home/Home";
import ProductDetail from "./common/ProductDetail";
import Footer from "./components/Footer";
import Shop from "./container/Shop/Shop";
import AboutUs from "./container/AboutUs/AboutUs";
import ContactUs from "./container/ContactUs/ContactUs";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route
          path="/products/:slug"
          theme="white"
          element={<ProductDetail />}
        />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
