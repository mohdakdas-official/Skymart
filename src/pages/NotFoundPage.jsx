import { Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft, Home, Search, Compass } from "lucide-react";

const NotFoundPage = () => {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background px-5 py-16">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

      {/* Logo */}
      <Link
        to="/"
        className="absolute left-5 top-6 inline-flex items-center gap-2 sm:left-10 sm:top-10"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <ShoppingBag size={21} />
        </div>

        <span className="text-xl font-bold tracking-tight text-foreground">
          SkyMart<span className="text-primary">.</span>
        </span>
      </Link>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        {/* 404 Illustration */}
        <div className="relative mx-auto mb-8 flex h-56 items-center justify-center sm:h-64">
          <span className="select-none text-[150px] font-black leading-none tracking-tighter text-primary/10 sm:text-[210px]">
            404
          </span>
        </div>

        {/* Text */}
        <div>
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Page Not Found
          </span>

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Oops! Lost Your Way?
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted sm:text-base">
            The page you're looking for doesn't exist, may have been moved, or
            is temporarily unavailable. Let's get you back on track.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
          >
            <Home size={17} />
            Back to Home
          </Link>

          <Link
            to="/shop"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted sm:w-auto"
          >
            <ShoppingBag size={17} />
            Explore Shop
          </Link>
        </div>

        {/* Back Button */}
        <button
          type="button"
          onClick={() => window.history.back()}
          className="cursor-pointer mt-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} />
          Go back to previous page
        </button>
      </div>

      {/* Footer */}
      <p className="absolute bottom-6 px-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} SkyMart. All rights reserved.
      </p>
    </main>
  );
};

export default NotFoundPage;
