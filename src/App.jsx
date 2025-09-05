import React from "react";
import Navbar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./container/Home/Home";
import ProductDetail from "./container/Home/ProductDetail";


const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:slug" theme="white" element={<ProductDetail />} />
      </Routes>
    </div>
  );
};

export default App;
