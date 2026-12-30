import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const HomeHero = ({
  user,
  productCount = 0,
  isLoading = false,
  deliveryThreshold = 100,
  shopNowTo = "/shop",
  viewAllTo = "/shop",
}) => {
  const hour = new Date().getHours();

  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const firstName = user?.fullName?.trim().split(/\s+/)[0] || "there";

  return (
    <section className="w-full">
      <div
        className="relative mt-5 sm:mt-8 mb-6 sm:mb-8 min-h-0 sm:min-h-90 overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-10 p-5 sm:p-8 lg:p-10 rounded-2xl border border-border bg-surface"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(128,128,128,0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(128,128,128,0.07) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      >
        {/* Main Content */}
        <div className="relative z-10 w-full max-w-xl">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-primary mb-3">
            {greeting} 👋
          </p>

          <h1 className="text-3xl min-[400px]:text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.1]">
            Welcome back,
            <br />
            <span className="text-primary">{firstName}!</span>
          </h1>

          <p className="mt-4 sm:mt-5 max-w-md text-sm sm:text-base leading-relaxed text-muted">
            Discover today's picks — hand-curated products across electronics,
            fashion, and more.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col min-[400px]:flex-row flex-wrap items-stretch min-[400px]:items-center gap-3 mt-6 sm:mt-7">
            <Link
              to={shopNowTo}
              className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-5 sm:px-6 rounded-xl bg-primary text-foreground text-sm font-semibold transition-all hover:opacity-90"
            >
              Shop Now
              <ArrowRight size={18} />
            </Link>

            <Link
              to={viewAllTo}
              className="inline-flex items-center justify-center h-11 sm:h-12 px-5 sm:px-6 rounded-xl border border-border text-foreground text-sm font-medium transition-colors hover:bg-muted"
            >
              View All Products
            </Link>
          </div>
        </div>

        {/* Highlights */}
        <div className="relative z-10 grid grid-cols-2 lg:flex lg:flex-col gap-3 w-full lg:w-auto lg:min-w-38.25">
          {/* Products Available */}
          <div className="flex flex-col items-center justify-center min-h-24 px-3 sm:px-5 py-4 rounded-2xl border border-primary/30 bg-primary/10">
            <span className="text-2xl sm:text-3xl font-bold text-primary">
              {isLoading ? "..." : productCount}
            </span>

            <span className="mt-1 text-[11px] sm:text-xs text-muted text-center">
              Products Available
            </span>
          </div>

          {/* Free Delivery */}
          <div className="flex flex-col items-center justify-center min-h-24 px-3 sm:px-5 py-4 rounded-2xl border border-border bg-surface/80">
            <span className="text-xl sm:text-2xl font-bold text-foreground">
              Free
            </span>

            <span className="mt-1 text-[11px] sm:text-xs text-muted text-center">
              Delivery on ${deliveryThreshold}+
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
