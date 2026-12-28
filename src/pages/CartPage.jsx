import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  ShieldCheck,
  Truck,
  ArrowLeft,
} from "lucide-react";

const CartPage = ({
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onApplyCoupon,
}) => {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 79;
  const total = subtotal + shipping;

  const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

  if (!cartItems.length) {
    return (
      <section className="w-full min-h-[65vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted/50">
            <ShoppingBag size={42} className="text-muted" />
          </div>

          <h1 className="text-2xl font-bold text-foreground">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-sm leading-6 text-muted">
            Looks like you haven't added anything to your cart yet. Explore our
            collection and find something you love.
          </p>

          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
          >
            Start Shopping
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-380">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm text-muted">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <span className="text-foreground">Shopping Cart</span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Shopping Cart
              </h1>
              <p className="mt-2 text-sm text-muted">
                You have {cartItems.length}{" "}
                {cartItems.length === 1 ? "item" : "items"} in your cart.
              </p>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-80"
            >
              <ArrowLeft size={16} />
              Continue Shopping
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px]">
          {/* Cart Items */}
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="hidden grid-cols-[1fr_110px_110px_40px] gap-4 border-b border-border bg-muted/40 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-muted sm:grid">
              <span>Product</span>
              <span className="text-center">Price</span>
              <span className="text-center">Quantity</span>
              <span />
            </div>

            <div className="divide-y divide-border">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-[1fr_110px_110px_40px] sm:items-center sm:gap-4 sm:px-5"
                >
                  {/* Product */}
                  <div className="flex min-w-0 items-center gap-4">
                    <Link
                      to={`/products/${item.slug}`}
                      className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-muted"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted">
                        {item.category}
                      </p>

                      <Link
                        to={`/products/${item.slug}`}
                        className="mt-1 block line-clamp-2 text-sm font-semibold text-foreground hover:text-primary"
                      >
                        {item.name}
                      </Link>

                      <p className="mt-2 text-sm font-bold text-foreground sm:hidden">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="hidden text-center text-sm font-semibold text-foreground sm:block">
                    {formatPrice(item.price)}
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-between sm:justify-center">
                    <span className="text-xs font-medium text-muted sm:hidden">
                      Quantity
                    </span>

                    <div className="flex items-center rounded-lg border border-border">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity?.(
                            item.id,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                        className="p-2 text-muted transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="min-w-8 text-center text-sm font-semibold text-foreground">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity?.(item.id, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="p-2 text-muted transition-colors hover:text-foreground"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Remove */}
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => onRemoveItem?.(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="rounded-lg p-2 text-muted transition-colors hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <aside className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="text-lg font-bold text-foreground">Order Summary</h2>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span className="font-semibold text-foreground">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted">Shipping</span>
                <span className="font-semibold text-foreground">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-xl font-bold text-foreground">
                    {formatPrice(total)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  Including applicable charges
                </p>
              </div>
            </div>

            {/* Coupon */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                onApplyCoupon?.(formData.get("coupon"));
              }}
              className="mt-6"
            >
              <label className="mb-2 block text-sm font-semibold text-foreground">
                Promo Code
              </label>

              <div className="flex gap-2">
                <div className="relative min-w-0 flex-1">
                  <Tag
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="text"
                    name="coupon"
                    placeholder="Enter code"
                    className="h-11 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm text-foreground outline-none focus:border-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-lg border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  Apply
                </button>
              </div>
            </form>

            <button
              type="button"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Proceed to Checkout
              <ArrowRight size={17} />
            </button>

            <div className="mt-6 space-y-3 border-t border-border pt-5">
              <div className="flex items-center gap-3 text-xs text-muted">
                <ShieldCheck size={18} className="shrink-0 text-primary" />
                Secure checkout
              </div>

              <div className="flex items-center gap-3 text-xs text-muted">
                <Truck size={18} className="shrink-0 text-primary" />
                Free shipping on orders above ₹999
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default CartPage;
