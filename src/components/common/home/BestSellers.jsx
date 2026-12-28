import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, ShoppingCart, Star, Eye } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Sony WH-1000XM5",
    category: "Electronics",
    slug: "sony-wh-1000xm5",
    price: 24990,
    originalPrice: 29990,
    rating: 4.8,
    reviews: 124,
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700&q=85",
  },
  {
    id: 2,
    name: "Classic Minimal Watch",
    category: "Accessories",
    slug: "classic-minimal-watch",
    price: 3499,
    originalPrice: 4999,
    rating: 4.6,
    reviews: 86,
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85",
  },
  {
    id: 3,
    name: "Premium Sneakers",
    category: "Fashion",
    slug: "premium-sneakers",
    price: 4299,
    originalPrice: 5999,
    rating: 4.7,
    reviews: 102,
    badge: "Trending",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=85",
  },
  {
    id: 4,
    name: "Modern Leather Backpack",
    category: "Accessories",
    slug: "modern-leather-backpack",
    price: 2799,
    originalPrice: 3999,
    rating: 4.5,
    reviews: 64,
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=85",
  },
];

const BestSellers = ({ onAddToCart }) => {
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
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
            Customer Favorites
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Best Sellers<span className="text-primary">.</span>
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

              {/* Bestseller Badge */}
              <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-md text-foreground text-[10px] font-bold uppercase tracking-wide">
                {product.badge}
              </span>

              {/* Discount Badge */}
              <span className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-primary text-foreground text-xs font-bold">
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
                title="Quick view"
                className="absolute bottom-3 left-3 w-10 h-10 flex items-center justify-center rounded-xl bg-background/90 backdrop-blur-md text-foreground transition-colors hover:text-primary"
              >
                <Eye size={19} />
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

              {/* Price */}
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

export default BestSellers;
