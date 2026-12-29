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

import { useProductById } from "../hooks/useProducts";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";
import toast from "react-hot-toast";

const ProductDetailsPage = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const { data: product, isLoading, isError } = useProductById(id);

  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (isLoading) {
    return (
      <div className="mx-auto grid max-w-380 grid-cols-1 gap-10 px-4 py-8 lg:grid-cols-2">
        <div className="aspect-square animate-pulse rounded-3xl bg-muted" />

        <div className="space-y-5">
          <div className="h-5 w-32 animate-pulse rounded bg-muted" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-muted" />
          <div className="h-6 w-28 animate-pulse rounded bg-muted" />
          <div className="h-24 animate-pulse rounded bg-muted" />
          <div className="h-12 w-full animate-pulse rounded bg-muted" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
        <Package size={48} className="text-muted" />

        <h1 className="mt-5 text-2xl font-bold text-foreground">
          Unable to Load Product
        </h1>

        <p className="mt-2 text-sm text-muted">
          Something went wrong while fetching product details.
        </p>

        <Link
          to="/shop"
          className="mt-6 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  if (!product?.id) {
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

  const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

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

          <Link to="/shop" className="hover:text-primary">
            {product.category}
          </Link>

          <ChevronRight size={15} />

          <span className="font-medium text-foreground">{product.title}</span>
        </nav>

        {/* Product Overview */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Product Gallery */}
          <div>
            <div className="group relative aspect-square overflow-hidden rounded-3xl bg-muted">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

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
            {/* <div className="mt-4 grid grid-cols-4 gap-3">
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
            </div> */}
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
              {product.category}
            </p>

            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill={
                      index < Math.round(product.rating.rate)
                        ? "currentColor"
                        : "none"
                    }
                    className="text-amber-500"
                  />
                ))}
              </div>

              <span className="text-sm font-semibold text-foreground">
                {product.rating.rate}
              </span>

              <span className="text-sm text-muted">
                ({product.rating.count} Reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-foreground">
                {formatPrice(product.price * quantity)}
              </span>
            </div>

            <p className="mt-5 text-sm leading-7 text-muted">
              {product.description}
            </p>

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
                  onClick={() => setQuantity((prev) => prev + 1)}
                  // disabled={!product.inStock || quantity >= product.stockCount}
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
                onClick={() => {
                  dispatch(addToCart(product, quantity));
                  toast.success("Product Added to Cart Successfully");
                }}
                className="flex h-13 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-foreground cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <ShoppingBag size={19} />
                Add to Cart
              </button>
              <Link
                to="/cart"
                className="flex h-13 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-foreground transition-opacity hover:opacity-90 disabled:opacity-50 border-2 border-border"
              >
                Go to Cart
              </Link>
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
            <button className="relative pb-4 text-sm font-semibold transition-colors text-primary">
              Description
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-primary" />
            </button>
          </div>

          <div className="max-w-3xl py-8">
            <h2 className="text-xl font-bold text-foreground">
              Product Description
            </h2>

            <p className="mt-4 text-sm leading-8 text-muted">
              {product.description}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ProductDetailsPage;
