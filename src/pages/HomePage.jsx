import { useEffect } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

import HomeHero from "../components/common/home/HomeHero";
import HomeStats from "../components/common/home/HomeStats";
import ShopByCategory from "../components/common/home/ShopByCategory";
import TopRated from "../components/common/home/TopRated";
import NewArrivals from "../components/common/home/NewArrivals";

import { selectUser } from "../store/slices/authSlice";

import { useProducts, useCategories } from "../hooks/useProducts";

import { selectCartCount, selectCartTotal } from "../store/slices/cartSlice";

const HomePage = () => {
  const user = useSelector(selectUser);
  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useProducts();

  const { data: categories = [] } = useCategories();

  // Redux cart data
  const cartItems = useSelector(selectCartCount);
  const cartValue = useSelector(selectCartTotal);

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
    <div className="w-full max-w-400 mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-stretch">
      <HomeHero
        user={user}
        productCount={products.length}
        isLoading={isLoading}
      />

      <HomeStats
        cartItems={cartItems}
        cartValue={cartValue}
        topProducts={topRated.length}
        categories={categories.length}
      />

      <ShopByCategory categories={categories} products={products} />

      <TopRated
        products={topRated}
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={refetch}
      />

      <NewArrivals
        products={newArrivals}
        isLoading={isLoading}
        isError={isError}
        error={error}
        onRetry={refetch}
      />
    </div>
  );
};

export default HomePage;
