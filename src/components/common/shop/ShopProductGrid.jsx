import { PackageSearch } from "lucide-react";
import { Link } from "react-router-dom";

const ShopProductGrid = ({ products = [], loading = false, onAddToCart }) => {
  if (loading) {
    return (
      <div className="grid gap-5 mb-8">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse overflow-hidden rounded-2xl border border-border"
          >
            <div className="aspect-square bg-muted" />

            <div className="p-4 space-y-3">
              <div className="h-4 w-3/4 rounded bg-muted" />
              <div className="h-4 w-1/2 rounded bg-muted" />
              <div className="h-10 w-full rounded-lg bg-muted" />
            </div>
          </div>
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
    <div className="grid gap-5 mb-8">
      {products.map((product) => (
        <article
          key={product.id}
          className={`group overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg ${
            viewMode === "list" ? "flex flex-col sm:flex-row" : "flex flex-col"
          }`}
        >
          {/* Product Image */}
          <Link
            to={`/products/${product.slug}`}
            className={`relative block overflow-hidden bg-muted ${
              viewMode === "list"
                ? "aspect-square sm:w-56 sm:shrink-0"
                : "aspect-square w-full"
            }`}
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {product.badge && (
              <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                {product.badge}
              </span>
            )}
          </Link>

          {/* Product Details */}
          <div className="flex flex-1 flex-col p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {product.category}
            </p>

            <Link to={`/products/${product.slug}`}>
              <h3 className="mt-2 text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors">
                {product.name}
              </h3>
            </Link>

            {product.rating && (
              <div className="mt-2 flex items-center gap-1.5 text-xs">
                <span className="text-amber-500">★</span>
                <span className="font-medium text-foreground">
                  {product.rating}
                </span>
                <span className="text-muted">
                  ({product.reviewCount || 0} reviews)
                </span>
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-base font-bold text-foreground">
                ₹{product.price?.toLocaleString("en-IN")}
              </span>

              {product.originalPrice > product.price && (
                <span className="text-xs text-muted line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {viewMode === "list" && product.description && (
              <p className="mt-3 text-sm leading-6 text-muted line-clamp-2">
                {product.description}
              </p>
            )}

            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => onAddToCart?.(product)}
              className="mt-auto pt-4"
            >
              <span
                className={`flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                  product.inStock
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "cursor-not-allowed bg-muted text-muted"
                }`}
              >
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </span>
            </button>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ShopProductGrid;
