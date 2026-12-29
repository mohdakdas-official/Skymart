import React, { useState } from "react";
import { Link } from "react-router-dom";
import { addToCart } from "../../../store/slices/cartSlice";
import toast from "react-hot-toast";
import { Heart, ShoppingCart, Star, Eye } from "lucide-react";
import { useDispatch } from "react-redux";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };
  const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

  return (
    <article
      key={product.id}
      className="group min-w-0 overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-primary/40"
    >
      {/* Product Image */}
      <div className="relative aspect-[4/4.3] overflow-hidden bg-muted">
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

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
            className={wishlist.includes(product.id) ? "text-red-500" : ""}
          />
        </button>

        {/* Quick View */}
        <Link
          to={`/products/${product.id}`}
          aria-label={`View ${product.title}`}
          title="Quick view"
          className="absolute bottom-3 left-3 w-10 h-10 flex items-center justify-center rounded-xl bg-background/90 backdrop-blur-md text-foreground transition-colors hover:text-primary"
        >
          <Eye size={19} />
        </Link>
      </div>

      {/* Product Details */}
      <div className="p-4">
        <p className="text-xs text-muted">{product.category}</p>

        <Link to={`/products/${product.id}`}>
          <h3 className="mt-1.5 text-base font-semibold text-foreground truncate transition-colors hover:text-primary">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2">
          <Star size={14} fill="currentColor" className="text-amber-400" />

          <span className="text-sm font-semibold text-foreground">
            {product.rating.rate}
          </span>

          <span className="text-xs text-muted">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-lg font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={() => {
            try {
              dispatch(addToCart(product));
              toast.success(
                "Add to Cart",
                "Product Added to Cart Successfully",
              );
            } catch (error) {
              toast.error("Adding Failed", "Adding To Cart Failed");
            }
          }}
          className="w-full h-11 mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary text-foreground text-sm font-semibold transition-all hover:opacity-90 active:scale-[0.98] cursor-pointer"
        >
          <ShoppingCart size={17} />
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
