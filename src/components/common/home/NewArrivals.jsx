import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  ShoppingCart,
  Star,
  ArrowUpRight,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    slug: "premium-wireless-headphones",
    price: 5499,
    originalPrice: 6999,
    rating: 4.8,
    reviews: 32,
    badge: "Just Dropped",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=85",
  },
  {
    id: 2,
    name: "Everyday Classic Sneakers",
    category: "Fashion",
    slug: "everyday-classic-sneakers",
    price: 3299,
    originalPrice: 4299,
    rating: 4.6,
    reviews: 18,
    badge: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=85",
  },
  {
    id: 3,
    name: "Minimalist Wrist Watch",
    category: "Accessories",
    slug: "minimalist-wrist-watch",
    price: 2799,
    originalPrice: 3499,
    rating: 4.7,
    reviews: 24,
    badge: "Just Dropped",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85",
  },
  {
    id: 4,
    name: "Modern Everyday Backpack",
    category: "Accessories",
    slug: "modern-everyday-backpack",
    price: 1899,
    originalPrice: 2499,
    rating: 4.5,
    reviews: 12,
    badge: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=85",
  },
];

const NewArrivals = ({ onAddToCart }) => {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

  const getDiscount = (price, originalPrice) =>
    Math.round(((originalPrice - price) / originalPrice) * 100);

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
        {products.map((product) => (
          <article
            key={product.id}
            className="group min-w-0 overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-primary/40"
          >
            {/* Product Image */}
            <div className="relative aspect-[4/4.3] overflow-hidden bg-muted">
              <Link
                to={`/products/${product.slug}`}
                className="block w-full h-full"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </Link>

              {/* New Badge */}
              <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wide">
                {product.badge}
              </span>

              {/* Discount */}
              <span className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-background/90 backdrop-blur-md text-foreground text-xs font-bold">
                -{getDiscount(product.price, product.originalPrice)}%
              </span>

              {/* Wishlist */}
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  wishlist.includes(product.id)
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
                title="Add to wishlist"
                className="absolute bottom-3 right-3 w-10 h-10 flex items-center justify-center rounded-xl bg-background/90 backdrop-blur-md text-foreground transition-colors hover:text-red-500"
              >
                <Heart
                  size={19}
                  fill={wishlist.includes(product.id) ? "currentColor" : "none"}
                  className={
                    wishlist.includes(product.id) ? "text-red-500" : ""
                  }
                />
              </button>

              {/* Quick View */}
              <Link
                to={`/products/${product.slug}`}
                aria-label={`View ${product.name}`}
                title="View product"
                className="absolute bottom-3 left-3 w-10 h-10 flex items-center justify-center rounded-xl bg-background/90 backdrop-blur-md text-foreground transition-colors hover:text-primary"
              >
                <ArrowUpRight size={19} />
              </Link>
            </div>

            {/* Product Details */}
            <div className="p-4">
              <p className="text-xs text-muted">{product.category}</p>

              <Link to={`/products/${product.slug}`}>
                <h3 className="mt-1.5 text-base font-semibold text-foreground truncate transition-colors hover:text-primary">
                  {product.name}
                </h3>
              </Link>

              {/* Rating */}
              <div className="flex items-center gap-1.5 mt-2">
                <Star
                  size={14}
                  fill="currentColor"
                  className="text-amber-400"
                />

                <span className="text-sm font-semibold text-foreground">
                  {product.rating}
                </span>

                <span className="text-xs text-muted">
                  ({product.reviews} reviews)
                </span>
              </div>

              {/* Pricing */}
              <div className="flex items-center gap-2 mt-4">
                <span className="text-lg font-bold text-foreground">
                  {formatPrice(product.price)}
                </span>

                <span className="text-sm text-muted line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              </div>

              {/* Add to Cart */}
              <button
                type="button"
                onClick={() => onAddToCart?.(product)}
                className="w-full h-11 mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary text-foreground text-sm font-semibold transition-all hover:opacity-90 active:scale-[0.98] cursor-pointer"
              >
                <ShoppingCart size={17} />
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
