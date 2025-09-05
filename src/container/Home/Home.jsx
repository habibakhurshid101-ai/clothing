import React from "react";
import Hero from "../../components/Hero";
import Popular from "../../components/Popular";
import Products from "../../components/Products";
import Collection from "../../components/Collection";


const Home = () => {
  return (
    <div>
      <Hero />
      <Popular />
      <Products />
      <Collection />
    </div>
  );
};

export default Home;
