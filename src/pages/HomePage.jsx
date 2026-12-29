import HomeHero from "../components/common/home/HomeHero";
import HomeStats from "../components/common/home/HomeStats";
import ShopByCategory from "../components/common/home/ShopByCategory";
import TopRated from "../components/common/home/TopRated";
import NewArrivals from "../components/common/home/NewArrivals";
import { useProducts } from "../hooks/useProducts";
import toast from "react-hot-toast";
import { useEffect } from "react";

const HomePage = () => {
  const { data: products = [], isLoading, isError, error } = useProducts();

  useEffect(() => {
    if (isError) {
      toast.error(error?.message || "Failed to load products.");
    }
  }, [isError, error]);

  const topRated = [...products]
    .sort((a, b) => b.rating.rate - a.rating.rate)
    .slice(0, 4);

  const newArrivals = [...products].sort((a, b) => b.id - a.id).slice(0, 4);

  return (
    <div className="max-w-400 px-10 flex flex-col items-stretch mx-auto">
      <HomeHero />
      <HomeStats />
      <ShopByCategory />
      <TopRated
        products={topRated}
        isLoading={isLoading}
        isError={isError}
        error={error}
      />
      <NewArrivals
        products={newArrivals}
        isLoading={isLoading}
        isError={isError}
        error={error}
      />
    </div>
  );
};

export default HomePage;
