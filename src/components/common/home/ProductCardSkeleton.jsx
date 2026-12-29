const ProductCardSkeleton = () => {
  return (
    <article
      aria-hidden="true"
      className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface animate-pulse"
    >
      {/* Product Image Skeleton */}
      <div className="relative aspect-[4/4.3] bg-muted/60">
        <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-muted" />
        <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-muted" />
      </div>

      {/* Product Details Skeleton */}
      <div className="p-4">
        {/* Category */}
        <div className="h-3 w-20 rounded bg-muted/60" />

        {/* Product Title */}
        <div className="h-5 w-4/5 rounded bg-muted/60 mt-3" />

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">
          <div className="w-4 h-4 rounded-full bg-muted/60" />
          <div className="h-3 w-8 rounded bg-muted/60" />
          <div className="h-3 w-20 rounded bg-muted/60" />
        </div>

        {/* Price */}
        <div className="h-6 w-24 rounded bg-muted/60 mt-5" />

        {/* Add to Cart Button */}
        <div className="w-full h-11 rounded-xl bg-muted/60 mt-4" />
      </div>
    </article>
  );
};

export default ProductCardSkeleton;
