import { Package, TrendingUp, Star, Tag } from "lucide-react";

const HomeStats = ({
  cartItems = 0,
  cartValue = 0,
  topProducts = 5,
  categories = 6,
  currencySymbol = "₹",
}) => {
  const stats = [
    {
      id: 1,
      icon: Package,
      value: cartItems,
      label: "Cart Items",
      description: "In your bag",
      color: "text-lime-400",
      bg: "bg-lime-400/10",
    },
    {
      id: 2,
      icon: TrendingUp,
      value: `${currencySymbol}${Number(cartValue).toFixed(2)}`,
      label: "Cart Value",
      description: "Ready to checkout",
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      id: 3,
      icon: Star,
      value: topProducts,
      label: "Top Products",
      description: "Highly rated",
      color: "text-amber-400",
      bg: "bg-amber-400/10",
    },
    {
      id: 4,
      icon: Tag,
      value: categories,
      label: "Categories",
      description: "To explore",
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
  ];

  return (
    <section className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.id}
            className="flex items-center gap-4 min-h-30 p-5 rounded-2xl border border-border bg-surface transition-colors hover:border-primary/40"
          >
            {/* Icon */}
            <div
              className={`shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl ${stat.bg} ${stat.color}`}
            >
              <Icon size={21} strokeWidth={2} />
            </div>

            {/* Content */}
            <div className="min-w-0">
              <p className="text-2xl font-bold text-foreground leading-tight">
                {stat.value}
              </p>

              <p className="mt-1 text-sm text-muted">{stat.label}</p>

              <p className="mt-1 text-xs text-muted/70">{stat.description}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default HomeStats;
