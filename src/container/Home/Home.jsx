import React from "react";
import Hero from "../../components/Hero";
import Popular from "../../components/Popular";
import Products from "../../components/Products";
import Collection from "../../components/Collection";
import Professional from "../../components/Professional";
import Discover from "../../components/Discover";
import NewestProduct from "../../components/NewestProduct";
import Quote from "../../components/Quote";
import Features from "../../components/Features";
import Explore from "../../components/Explore";


const Home = () => {
  return (
    <div>
      <Hero />
      <Popular />
      <Products />
      <Collection />
      <Professional />
      <Discover />
      <NewestProduct />
      <Quote />
      <Features />
      <Explore />
    </div>
  );
};

export default Home;
