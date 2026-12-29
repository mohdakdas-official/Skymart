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
  ChevronRight,
  Package,
} from "lucide-react";

import { useProductById, useProductsByCategory } from "../hooks/useProducts";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, selectCartItems } from "../store/slices/cartSlice";
import ProductCard from "../components/common/home/ProductCard";
import toast from "react-hot-toast";

const ProductDetailsPage = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItems);

  const { data: product, isLoading, isError } = useProductById(id);
  const { data: relatedProductsData = [], isLoading: isRelatedLoading } =
    useProductsByCategory(product?.category);
  const isInCart = cartItems.some((item) => item.id === product?.id);

  const relatedProducts = relatedProductsData
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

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
            {isInCart && (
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
                    aria-label="Increase quantity"
                    className="p-3 text-muted transition-colors hover:text-foreground"
                  >
                    <Plus size={17} />
                  </button>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  const quantityToAdd = isInCart ? quantity : 1;

                  dispatch(
                    addToCart({
                      ...product,
                      quantity: quantityToAdd,
                    }),
                  );

                  toast.success(
                    isInCart
                      ? `${quantityToAdd} more item(s) added to cart!`
                      : "Product added to cart successfully!",
                  );

                  if (!isInCart) {
                    setQuantity(1);
                  }
                }}
                className="flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
              >
                <ShoppingBag size={19} />

                {isInCart ? "Added to Cart" : "Add to Cart"}
              </button>
              {isInCart && (
                <Link
                  to="/cart"
                  className="flex h-13 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-foreground transition-opacity hover:opacity-90 disabled:opacity-50 border-2 border-border"
                >
                  Go to Cart
                </Link>
              )}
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

        {/* Related Products */}
        {(isRelatedLoading || relatedProducts.length > 0) && (
          <section className="mt-20 border-t border-border pt-12">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
                You May Also Like
              </p>

              <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                Related Products
              </h2>

              <p className="mt-2 text-sm text-muted">
                Explore more products from the same category.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {isRelatedLoading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="animate-pulse overflow-hidden rounded-2xl border border-border bg-surface"
                    >
                      <div className="aspect-[4/4.3] bg-muted" />

                      <div className="space-y-3 p-4">
                        <div className="h-3 w-20 rounded bg-muted" />
                        <div className="h-5 w-full rounded bg-muted" />
                        <div className="h-5 w-2/3 rounded bg-muted" />
                        <div className="h-8 w-24 rounded bg-muted" />
                      </div>
                    </div>
                  ))
                : relatedProducts.map((relatedProduct) => (
                    <ProductCard
                      key={relatedProduct.id}
                      product={relatedProduct}
                    />
                  ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default ProductDetailsPage;
