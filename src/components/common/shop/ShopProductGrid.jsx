import { PackageSearch } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCardSkeleton from "../home/ProductCardSkeleton";
import ProductCard from "../home/ProductCard";

const ShopProductGrid = ({ products = [], isLoading, onAddToCart }) => {
  const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-8">
        {Array.from({ length: 4 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-border px-5 text-center mb-8">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <PackageSearch size={30} className="text-muted" />
        </div>

        <h3 className="text-lg font-semibold text-foreground">
          No Products Found
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
          We couldn't find any products matching your selection. Try adjusting
          your filters or search for something else.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-8">
      {products.map((product) => (
        <ProductCard product={product} key={product.id} />
      ))}
    </div>
  );
};

export default ShopProductGrid;
