import React from "react";
import HomeHero from "../components/common/home/HomeHero";
import HomeStats from "../components/common/home/HomeStats";
import ShopByCategory from "../components/common/home/ShopByCategory";
import BestSellers from "../components/common/home/BestSellers";
import NewArrivals from "../components/common/home/NewArrivals";

const HomePage = () => {
  return (
    <div className="max-w-400 px-10 flex flex-col items-stretch mx-auto">
      <HomeHero />
      <HomeStats />
      <ShopByCategory />
      <BestSellers />
      <NewArrivals />
    </div>
  );
};

export default HomePage;
