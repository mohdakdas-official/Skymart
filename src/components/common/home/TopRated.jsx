import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useDispatch } from "react-redux";

import ProductCardSkeleton from "./ProductCardSkeleton";
import ProductCard from "./ProductCard";

const TopRated = ({ products = [], isLoading, isError, error }) => {
  return (
    <section className="w-full space-y-7 mb-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
            Customer Favorites
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Top Rated<span className="text-primary">.</span>
          </h2>

          <p className="mt-2 text-sm text-muted">
            The products everyone is talking about.
          </p>
        </div>

        <Link
          to="/products?sort=bestselling"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
        >
          View All Products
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

export default TopRated;
