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
        className="relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-10 min-h-90 p-8 sm:p-10 mt-8 rounded-2xl border border-border bg-surface mb-8"
        style={{
          backgroundImage: `
          linear-gradient(to right, rgba(128,128,128,0.07) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(128,128,128,0.07) 1px, transparent 1px)
        `,
          backgroundSize: "40px 40px",
        }}
      >
        {/* Main Content */}
        <div className="relative z-10 max-w-xl">
          <p className="text-sm font-medium uppercase tracking-wider text-primary mb-3">
            {greeting} 👋
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.08]">
            Welcome back,
            <br />
            <span className="text-primary">{firstName}!</span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Discover today's picks — hand-curated products across electronics,
            fashion, and more.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-7">
            <Link
              to={shopNowTo}
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-primary text-foreground text-sm font-semibold transition-all hover:opacity-90"
            >
              Shop Now
              <ArrowRight size={18} />
            </Link>

            <Link
              to={viewAllTo}
              className="inline-flex items-center justify-center h-12 px-6 rounded-xl border border-border text-foreground text-sm font-medium transition-colors hover:bg-muted"
            >
              View All Products
            </Link>
          </div>
        </div>

        {/* Highlights */}
        <div className="relative z-10 flex sm:flex-col gap-3 sm:min-w-38.25">
          {/* Products Available */}
          <div className="flex-1 sm:flex-none flex flex-col items-center justify-center min-h-23.5 px-5 py-4 rounded-2xl border border-primary/30 bg-primary/10">
            <span className="text-3xl font-bold text-primary">
              {isLoading ? "..." : productCount}+
            </span>

            <span className="mt-1 text-xs text-muted whitespace-nowrap">
              Products Available
            </span>
          </div>

          {/* Free Delivery */}
          <div className="flex-1 sm:flex-none flex flex-col items-center justify-center min-h-21.5 px-5 py-4 rounded-2xl border border-border bg-surface/80">
            <span className="text-2xl font-bold text-foreground">Free</span>

            <span className="mt-1 text-xs text-muted whitespace-nowrap">
              Delivery on ${deliveryThreshold}+
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
