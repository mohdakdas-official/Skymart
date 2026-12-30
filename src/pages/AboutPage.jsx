import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  Sparkles,
  Package,
  Users,
  Globe,
  Target,
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Every decision starts with our customers. We focus on making every shopping experience simple, enjoyable and worthwhile.",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
  },
  {
    icon: ShieldCheck,
    title: "Quality You Trust",
    description:
      "We believe great shopping starts with products that deliver genuine value, quality and reliability.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    icon: Sparkles,
    title: "Curated Selection",
    description:
      "From everyday essentials to exciting finds, we bring different categories together in one convenient place.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    icon: Truck,
    title: "Convenient Shopping",
    description:
      "A smooth shopping journey, straightforward checkout and reliable delivery are at the heart of our experience.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
];

const stats = [
  { value: "6+", label: "Product Categories", icon: Package },
  { value: "100+", label: "Products to Explore", icon: ShoppingBag },
  { value: "24/7", label: "Online Shopping", icon: Globe },
  { value: "100%", label: "Customer Focus", icon: Users },
];

const AboutPage = () => {
  return (
    <main className="w-full max-w-400 mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-stretch">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-110 flex items-center rounded-3xl border border-border bg-surface">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=85"
            alt="Modern retail shopping experience"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/90 to-background/30" />
        </div>

        <div className="relative z-10 max-w-2xl p-8 sm:p-14">
          <span className="inline-flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-[0.2em]">
            <Sparkles size={15} />
            More Than Just Shopping
          </span>

          <h1 className="mt-5 text-4xl sm:text-6xl font-bold tracking-tight leading-[1.1] text-foreground">
            Shopping Made
            <br />
            <span className="text-primary">Better. Simpler.</span>
            <br />
            Smarter.
          </h1>

          <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-muted">
            Welcome to SkyMart — your destination for discovering products you
            love, exploring new possibilities and enjoying a better way to shop
            online.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-8 h-12 px-6 rounded-xl bg-primary text-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Explore Our Store
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Brand Story */}
      <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl aspect-5/4 border border-border">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1000&q=85"
              alt="Online shopping and product selection"
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div className="absolute -bottom-5 -right-3 sm:-right-5 p-5 sm:p-6 rounded-2xl bg-primary text-foreground shadow-xl">
            <ShoppingBag size={25} />
            <p className="mt-3 text-lg font-bold">Shop Smarter</p>
            <p className="text-xs opacity-80">Discover More Every Day</p>
          </div>
        </div>

        <div className="pt-5 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Our Story
          </p>

          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
            Bringing Everything You Love,
            <span className="text-primary"> Together.</span>
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
            <p>
              We created SkyMart around a simple idea: online shopping should
              feel effortless. Finding the right products shouldn't mean jumping
              between countless stores.
            </p>

            <p>
              That's why SkyMart brings multiple product categories together in
              one convenient destination. Whether you're looking for technology,
              fashion, lifestyle essentials or something new, there's always
              more to discover.
            </p>

            <p>
              Our focus is on building a shopping experience that feels
              intuitive, accessible and enjoyable at every step.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-7 text-sm font-semibold text-primary hover:gap-3 transition-all"
          >
            Discover SkyMart
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            SkyMart At A Glance
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
            Everything In One Place.
          </h2>

          <p className="mt-3 text-sm text-muted">
            A growing destination designed around convenient shopping.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="p-5 sm:p-7 rounded-2xl border border-border bg-surface text-center"
              >
                <div className="w-11 h-11 mx-auto flex items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={21} />
                </div>

                <h3 className="mt-4 text-3xl font-bold text-foreground">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-muted">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Our Values */}
      <section className="space-y-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            What Drives Us
          </p>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground">
            The Values Behind SkyMart.
          </h2>

          <p className="mt-3 text-sm text-muted leading-relaxed">
            Great shopping is about more than products. It's about the
            experience, trust and convenience that come with every purchase.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="group p-6 rounded-2xl border border-border bg-surface hover:border-primary/40 transition-colors"
              >
                <div
                  className={`w-12 h-12 flex items-center justify-center rounded-xl ${value.bg} ${value.color}`}
                >
                  <Icon size={23} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative overflow-hidden rounded-3xl bg-primary p-8 sm:p-14">
        <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full border-40 border-foreground/10" />
        <div className="absolute -bottom-32 -left-16 w-72 h-72 rounded-full border-40 border-foreground/10" />

        <div className="relative z-10 max-w-2xl mx-auto text-center text-foreground">
          <Target size={32} className="mx-auto" />

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
            Our Mission
          </p>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
            Making Better Shopping Accessible to Everyone.
          </h2>

          <p className="mt-5 text-sm sm:text-base leading-relaxed opacity-80">
            We're building a destination where discovering great products is
            simple, shopping feels effortless and every experience brings you a
            little more value.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-8 px-6 h-12 rounded-xl bg-background text-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Start Shopping
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center max-w-2xl mx-auto px-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Your Next Favorite Find Awaits
        </p>

        <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-foreground">
          Ready to Explore SkyMart?
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-muted">
          Browse our collections, discover something new and find products that
          make everyday life better.
        </p>

        <Link
          to="/shop"
          className="inline-flex items-center gap-2 mt-7 h-12 px-7 rounded-xl bg-primary text-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Start Exploring
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
};

export default AboutPage;
