import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const ShopHero = () => {
  return (
    <section className="w-full my-8">
      <div className="relative w-full min-h-75 sm:min-h-87.5 overflow-hidden rounded-3xl bg-[#17232B]">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=85"
          alt="Modern shopping store"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-[#101B22] via-[#101B22]/90 to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center min-h-75 sm:min-h-87.5 max-w-3xl px-6 py-12 sm:px-10 lg:px-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-white/60 mb-8">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>

            <span>/</span>

            <span className="text-white">Shop</span>
          </div>

          {/* Label */}
          <div className="flex items-center gap-2 mb-5">
            <Sparkles size={16} className="text-primary" />

            <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-primary">
              Explore Our Collection
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white">
            Find Everything
            <br />
            <span className="text-primary">You Love.</span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-lg text-sm sm:text-base leading-7 text-white/65">
            Discover products that match your lifestyle. Explore our collection
            of handpicked essentials, everyday favourites and more.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ShopHero;
