import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ShopHero from "../components/common/shop/ShopHero";
import ShopProductGrid from "../components/common/shop/ShopProductGrid";
import ShopToolbar from "../components/common/shop/ShopToolBar";
import { useProducts, useCategories } from "../hooks/useProducts";

const ShopPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [searchParams, setSearchParams] = useSearchParams();
  const filterBy = searchParams.get("category") || "all-categories";
  const { data: products = [], isLoading } = useProducts();
  const { data: categories = [] } = useCategories();

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();

      result = result.filter(
        (product) =>
          product.title.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query),
      );
    }

    // Category
    if (filterBy !== "all-categories") {
      result = result.filter((product) => product.category === filterBy);
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "newest":
        result.sort((a, b) => b.id - a.id);
        break;

      case "top-rated":
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;

      default:
        break;
    }

    return result;
  }, [products, searchQuery, filterBy, sortBy]);

  const handleCategoryChange = (category) => {
    setSearchParams((params) => {
      const nextParams = new URLSearchParams(params);

      if (category === "all-categories") {
        nextParams.delete("category");
      } else {
        nextParams.set("category", category);
      }

      return nextParams;
    });
  };

  return (
    <div className="w-full max-w-400 mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-stretch">
      <ShopHero />
      <ShopToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        filterBy={filterBy}
        onFilterChange={handleCategoryChange}
        totalProducts={filteredProducts.length}
        categories={categories}
        onClearFilters={() => setSearchQuery("")}
      />
      <ShopProductGrid products={filteredProducts} isLoading={isLoading} />
    </div>
  );
};

export default ShopPage;
