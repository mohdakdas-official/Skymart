import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductCardSkeleton from "./ProductCardSkeleton";
import ProductCard from "./ProductCard";

const NewArrivals = ({ products = [], isLoading, isError, error, onRetry }) => {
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
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
        >
          Explore New Arrivals
          <ArrowRight size={17} />
        </Link>
      </div>

      {/* Products Grid */}
      {isError ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 rounded-2xl border border-border bg-surface">
          <p className="text-base font-semibold text-foreground">
            Failed to load new arrivals.
          </p>

          <p className="text-sm text-muted">
            {error?.message || "Something went wrong. Please try again."}
          </p>

          <button
            onClick={onRetry}
            className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Try Again
          </button>
        </div>
      ) : isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.from({ length: 4 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="py-12 text-center rounded-2xl border border-border bg-surface">
          <p className="text-base font-semibold text-foreground">
            No new arrivals available.
          </p>

          <p className="mt-2 text-sm text-muted">
            Check back later for new products.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      )}
    </section>
  );
};

export default NewArrivals;
