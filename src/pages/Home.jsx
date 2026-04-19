import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import PopularCategories from "../sections/popularCategories";
import BestDeal from "../sections/BestDeal";
import Topdeals from "../sections/Topdeals";
import Officialbrand from "../sections/Officialbrand";
import { Accessories, ItemsFashion } from "../sections/Items";
import Footer from "../components/Footer";
const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <PopularCategories />
      <BestDeal />
      <Topdeals />
      <Officialbrand />
      <Accessories />
      <ItemsFashion />
      <Footer />
    </div>
  );
};

export default Home;
