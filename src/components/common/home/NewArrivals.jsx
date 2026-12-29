import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  ShoppingCart,
  Star,
  ArrowUpRight,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../store/slices/cartSlice";
import toast from "react-hot-toast";
import ProductCardSkeleton from "./ProductCardSkeleton";
import ProductCard from "./ProductCard";

const NewArrivals = ({ products = [], isLoading, isError, error }) => {
  const dispatch = useDispatch();
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

  return (
    <section className="w-full space-y-7 mb-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-primary mb-3">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em]">
              Fresh Drops
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            New Arrivals<span className="text-primary">.</span>
          </h2>

          <p className="mt-2 text-sm text-muted">
            Fresh finds, latest trends and things you'll love.
          </p>
        </div>

        <Link
          to="/products?sort=newest"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
        >
          Explore New Arrivals
          <ArrowRight size={17} />
        </Link>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {isLoading
          ? Array.from({ length: 4 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          : products.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
      </div>
    </section>
  );
};

export default NewArrivals;
