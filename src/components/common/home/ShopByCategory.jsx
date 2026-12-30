import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const categoryConfig = {
  electronics: {
    name: "Electronics",
    description: "Upgrade your everyday tech.",
    badge: "Most Popular",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000&q=85",
  },

  jewelery: {
    name: "Jewelery",
    description: "Discover pieces that define your style.",
    badge: "Trending",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&q=85",
  },

  "men's clothing": {
    name: "Men's Clothing",
    description: "Find your signature style.",
    badge: "",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85",
  },

  "women's clothing": {
    name: "Women's Clothing",
    description: "Explore styles made for you.",
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85",
  },
};

const ShopByCategory = ({ categories = [], products = [] }) => {
  const categoryItems = categories
    .map((category) => {
      const config = categoryConfig[category];

      return {
        id: category,
        slug: category,
        ...config,
        count: products.filter((product) => product.category === category)
          .length,
      };
    })
    .filter((category) => category.name);

  return (
    <section className="w-full space-y-7 mb-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-primary mb-3">
            <Sparkles size={16} />
            <span className="text-xs font-semibold tracking-[0.18em] uppercase">
              Curated Collections
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Shop by Category<span className="text-primary">.</span>
          </h2>

          <p className="mt-2 text-sm text-muted">
            Explore collections made for everything you love.
          </p>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
        >
          Explore All Categories
          <ArrowRight size={17} />
        </Link>
      </div>

      {/* Category Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-4">
        {categoryItems.map((category, index) => (
          <Link
            key={category.id}
            to={`/shop?category=${encodeURIComponent(category.slug)}`}
            className={`group relative isolate overflow-hidden min-h-64 md:min-h-0 rounded-2xl border border-border bg-surface ${
              index === 0 ? "md:col-span-2 md:row-span-2 md:min-h-125" : ""
            }`}
          >
            {/* Category Image */}
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="absolute inset-0 -z-20 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/25 to-black/5" />

            {/* Badge */}
            {category.badge && (
              <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-[10px] font-semibold tracking-wide uppercase">
                {category.badge}
              </span>
            )}

            {/* Explore Icon */}
            <div className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </div>

            {/* Category Content */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-xs text-white/70 font-medium mb-2">
                {category.count} Products
              </p>

              <h3
                className={`font-bold text-white tracking-tight ${
                  index === 0 ? "text-3xl sm:text-4xl" : "text-2xl"
                }`}
              >
                {category.name}
              </h3>

              <p className="mt-2 text-sm text-white/70">
                {category.description}
              </p>

              <div className="flex items-center gap-2 mt-4 text-sm font-semibold text-white">
                Explore Collection
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ShopByCategory;
