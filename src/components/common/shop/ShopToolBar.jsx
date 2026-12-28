import { Search, SlidersHorizontal, ArrowUpDown, X } from "lucide-react";

const categories = {
  electronics: "Electronics",
  fashion: "Fashion",
  "home-living": "Home & Living",
  beauty: "Beauty",
  sports: "Sports & Fitness",
  accessories: "Accessories",
};

const sortOptions = {
  "price-low": "Price: Low to High",
  "price-high": "Price: High to Low",
  newest: "Newest Arrivals",
  "top-rated": "Top Rated",
};

const ShopToolbar = ({
  searchQuery = "",
  onSearchChange,
  sortBy = "featured",
  onFilterChange,
  filterBy = "all-categories",
  onSortChange,
  totalProducts = 0,
  onFilterClick,
  onClearFilters,
}) => {
  const activeFilters = [];

  if (categories[filterBy]) {
    activeFilters.push({
      label: categories[filterBy],
      onRemove: () => onFilterChange?.("all-categories"),
    });
  }

  if (sortOptions[sortBy]) {
    activeFilters.push({
      label: sortOptions[sortBy],
      onRemove: () => onSortChange?.("featured"),
    });
  }

  const handleClearAll = () => {
    onFilterChange?.("all-categories");
    onSortChange?.("featured");
    onClearFilters?.();
  };

  return (
    <section className="w-full flex flex-col gap-5 mb-8">
      {/* Top Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Explore Products
          </h2>

          <p className="mt-1 text-sm text-muted">
            Showing {totalProducts} products
          </p>
        </div>

        {/* Mobile Filter Button */}
        <button
          type="button"
          onClick={onFilterClick}
          className="flex sm:hidden items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          <SlidersHorizontal size={17} />
          Filters
        </button>
      </div>

      {/* Toolbar Controls */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <label htmlFor="search">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
          </label>

          <input
            type="text"
            id="search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search products..."
            className="w-full h-12 rounded-xl border border-border bg-surface pl-11 pr-11 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-primary"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange?.("")}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Category Filter */}
          <div className="relative flex-1 sm:flex-none">
            <SlidersHorizontal
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            />

            <select
              value={filterBy}
              onChange={(e) => onFilterChange?.(e.target.value)}
              className="w-full sm:w-48 h-12 appearance-none rounded-xl border border-border bg-surface pl-9 pr-4 text-sm text-foreground outline-none focus:border-primary cursor-pointer"
            >
              <option value="all-categories">All Categories</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="home-living">Home & Living</option>
              <option value="beauty">Beauty</option>
              <option value="sports">Sports & Fitness</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>

          {/* Sorting */}
          <div className="relative flex-1 sm:flex-none">
            <ArrowUpDown
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            />

            <select
              value={sortBy}
              onChange={(e) => onSortChange?.(e.target.value)}
              className="w-full sm:w-52 h-12 appearance-none rounded-xl border border-border bg-surface pl-9 pr-4 text-sm text-foreground outline-none focus:border-primary cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
              <option value="top-rated">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-muted">Active:</span>

          {activeFilters.map((filter) => (
            <span
              key={filter.label}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-foreground"
            >
              {filter.label}

              <button
                type="button"
                onClick={filter.onRemove}
                aria-label={`Remove ${filter.label} filter`}
                className="text-muted hover:text-destructive transition-colors"
              >
                <X size={14} />
              </button>
            </span>
          ))}

          <button
            type="button"
            onClick={handleClearAll}
            className="text-xs font-semibold text-primary hover:underline ml-1"
          >
            Clear All
          </button>
        </div>
      )}
    </section>
  );
};

export default ShopToolbar;
