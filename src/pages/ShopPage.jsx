import { useMemo, useState } from "react";
import ShopHero from "../components/common/shop/ShopHero";
import ShopProductGrid from "../components/common/shop/ShopProductGrid";
import ShopToolbar from "../components/common/shop/ShopToolBar";
import { useProducts } from "../hooks/useProducts";

const ShopPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [filterBy, setFilterBy] = useState("all-categories");
  const { data: products = [], isLoading, isError, error } = useProducts();

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query),
      );
    }

    // Category
    if (filterBy !== "all-categories") {
      result = result.filter((product) => product.categorySlug === filterBy);
    }

    return result;
  }, [products, searchQuery, filterBy]);

  return (
    <div className="max-w-400 mx-auto px-4 sm:px-6 lg:px-10">
      <ShopHero />
      <ShopToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        filterBy={filterBy}
        onFilterChange={setFilterBy}
        totalProducts={filteredProducts.length}
      />
      <ShopProductGrid products={filteredProducts} />
    </div>
  );
};

export default ShopPage;
