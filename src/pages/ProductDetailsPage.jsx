import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ShoppingBag,
  Heart,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  Minus,
  Plus,
  Check,
  ChevronRight,
  Package,
} from "lucide-react";

// Temporary product data
const products = [
  {
    id: "1",
    slug: "wireless-headphones",
    name: "Premium Wireless Headphones",
    category: "Electronics",
    categorySlug: "electronics",
    price: 2499,
    originalPrice: 3499,
    rating: 4.8,
    reviewCount: 128,
    badge: "Bestseller",
    inStock: true,
    stockCount: 12,
    description:
      "Experience exceptional sound quality with our premium wireless headphones. Designed for comfort, clarity and an immersive listening experience, these headphones are perfect for everyday use.",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=900",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900",
    ],
    features: [
      "Premium sound quality",
      "Long-lasting battery life",
      "Comfortable ergonomic design",
      "Wireless Bluetooth connectivity",
    ],
  },
];

const ProductDetailsPage = ({ onAddToCart, onBuyNow }) => {
  const { slug } = useParams();

  const product = products.find((item) => item.slug === slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
        <Package size={48} className="text-muted" />

        <h1 className="mt-5 text-2xl font-bold text-foreground">
          Product Not Found
        </h1>

        <p className="mt-2 text-sm text-muted">
          The product you are looking for doesn't exist.
        </p>

        <Link
          to="/shop"
          className="mt-6 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );

  const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

  const handleAddToCart = () => {
    onAddToCart?.({
      ...product,
      quantity,
    });
  };

  const handleBuyNow = () => {
    onBuyNow?.({
      ...product,
      quantity,
    });
  };

  return (
    <main className="w-full px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-380">
        {/* Breadcrumb */}
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>

          <ChevronRight size={15} />

          <Link to="/shop" className="hover:text-primary">
            Shop
          </Link>

          <ChevronRight size={15} />

          <Link
            to={`/shop?category=${product.categorySlug}`}
            className="hover:text-primary"
          >
            {product.category}
          </Link>

          <ChevronRight size={15} />

          <span className="font-medium text-foreground">{product.name}</span>
        </nav>

        {/* Product Overview */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Product Gallery */}
          <div>
            <div className="group relative aspect-square overflow-hidden rounded-3xl bg-muted">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {product.badge && (
                <span className="absolute left-5 top-5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
                  {product.badge}
                </span>
              )}

              <button
                type="button"
                onClick={() => setIsWishlisted(!isWishlisted)}
                aria-label="Toggle wishlist"
                aria-pressed={isWishlisted}
                className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-surface shadow-md transition-colors hover:text-red-500"
              >
                <Heart
                  size={20}
                  fill={isWishlisted ? "currentColor" : "none"}
                  className={isWishlisted ? "text-red-500" : ""}
                />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square overflow-hidden rounded-xl border-2 transition-colors ${
                    selectedImage === index
                      ? "border-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
              {product.category}
            </p>

            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill={
                      index < Math.round(product.rating)
                        ? "currentColor"
                        : "none"
                    }
                    className="text-amber-500"
                  />
                ))}
              </div>

              <span className="text-sm font-semibold text-foreground">
                {product.rating}
              </span>

              <span className="text-sm text-muted">
                ({product.reviewCount} Reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-foreground">
                {formatPrice(product.price)}
              </span>

              {product.originalPrice > product.price && (
                <>
                  <span className="text-lg text-muted line-through">
                    {formatPrice(product.originalPrice)}
                  </span>

                  <span className="rounded-lg bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-600">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-sm leading-7 text-muted">
              {product.description}
            </p>

            {/* Stock */}
            <div className="mt-6 flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  product.inStock ? "bg-emerald-500" : "bg-red-500"
                }`}
              />

              <span
                className={`text-sm font-semibold ${
                  product.inStock ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {product.inStock
                  ? `In Stock (${product.stockCount} available)`
                  : "Currently Out of Stock"}
              </span>
            </div>

            {/* Quantity */}
            <div className="mt-8">
              <p className="mb-3 text-sm font-semibold text-foreground">
                Quantity
              </p>

              <div className="inline-flex items-center rounded-xl border border-border">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="p-3 text-muted transition-colors hover:text-foreground disabled:opacity-40"
                >
                  <Minus size={17} />
                </button>

                <span className="min-w-12 text-center text-sm font-semibold text-foreground">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((prev) =>
                      Math.min(product.stockCount, prev + 1),
                    )
                  }
                  disabled={!product.inStock || quantity >= product.stockCount}
                  aria-label="Increase quantity"
                  className="p-3 text-muted transition-colors hover:text-foreground disabled:opacity-40"
                >
                  <Plus size={17} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex h-13 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBag size={19} />
                Add to Cart
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="flex h-13 items-center justify-center rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
              >
                Buy Now
              </button>
            </div>

            {/* Benefits */}
            <div className="mt-9 space-y-4 border-t border-border pt-6">
              <div className="flex items-center gap-3">
                <Truck size={21} className="text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Fast & Reliable Delivery
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Delivered right to your doorstep.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck size={21} className="text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Secure Payments
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Safe and secure checkout experience.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <RotateCcw size={21} className="text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Easy Returns
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Hassle-free return experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <section className="mt-20 border-t border-border pt-10">
          <div className="flex flex-wrap gap-8 border-b border-border">
            {[
              { id: "description", label: "Description" },
              { id: "features", label: "Features" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-4 text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "text-primary"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {tab.label}

                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-primary" />
                )}
              </button>
            ))}
          </div>

          <div className="max-w-3xl py-8">
            {activeTab === "description" ? (
              <>
                <h2 className="text-xl font-bold text-foreground">
                  Product Description
                </h2>

                <p className="mt-4 text-sm leading-8 text-muted">
                  {product.description}
                </p>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold text-foreground">
                  Product Features
                </h2>

                <ul className="mt-5 space-y-4">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-muted"
                    >
                      <Check size={17} className="shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default ProductDetailsPage;
