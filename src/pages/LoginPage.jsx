import { Link, useLocation, useNavigate } from "react-router-dom";
import LoginForm from "../components/common/Auth/LoginForm";
import { ShoppingBag, ShieldCheck, Truck, Headphones } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { login, selectAuthStatus } from "../store/slices/authSlice";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const status = useSelector(selectAuthStatus);
  const isLoading = status === "loading";

  const handleLogin = async (credentials) => {
    try {
      await dispatch(login(credentials)).unwrap();

      toast.success("Welcome back!");

      const redirectTo = location.state?.from
        ? `${location.state.from.pathname}${location.state.from.search}${location.state.from.hash}`
        : "/home";
      navigate(redirectTo, { replace: true });
    } catch (error) {
      toast.error(error || "Login failed. Please try again.");
    }
  };

  return (
    <main className="min-h-screen w-full grid lg:grid-cols-2 bg-background">
      {/* Left Visual Section */}
      <section className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#17232B] p-12 xl:p-16">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&auto=format&fit=crop&q=85"
          alt="SkyMart shopping experience"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-linear-to-br from-[#101B22]/95 via-[#101B22]/75 to-[#101B22]/50" />

        <div className="relative z-10">
          <Link to="/auth/login" className="inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShoppingBag size={23} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">
              SkyMart<span className="text-primary">.</span>
            </span>
          </Link>
        </div>

        <div className="relative z-10 max-w-xl">
          <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            Your Shopping Destination
          </span>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white xl:text-6xl">
            Everything You Love,
            <span className="block text-primary">All in One Place.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-white/65">
            Discover a better way to shop. Explore premium collections, find
            everyday essentials and enjoy a seamless shopping experience.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6">
            <div className="flex items-center gap-3">
              <ShieldCheck size={23} className="text-primary" />
              <span className="text-sm text-white/80">Secure Shopping</span>
            </div>

            <div className="flex items-center gap-3">
              <Truck size={23} className="text-primary" />
              <span className="text-sm text-white/80">Fast Delivery</span>
            </div>

            <div className="flex items-center gap-3">
              <Headphones size={23} className="text-primary" />
              <span className="text-sm text-white/80">Customer Support</span>
            </div>

            <div className="flex items-center gap-3">
              <ShoppingBag size={23} className="text-primary" />
              <span className="text-sm text-white/80">Quality Products</span>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-white/40">
          © {new Date().getFullYear()} SkyMart. All rights reserved.
        </p>
      </section>

      {/* Right Login Section */}
      <section className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-10 lg:px-14 xl:px-20">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile Logo */}
          <Link
            to="/auth/login"
            className="mb-10 inline-flex items-center gap-2 lg:hidden"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShoppingBag size={21} />
            </div>
            <span className="text-xl font-bold text-foreground">
              SkyMart<span className="text-primary">.</span>
            </span>
          </Link>

          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              Welcome Back
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-muted">
              Enter your details below to access your account and continue
              shopping.
            </p>
          </div>

          <LoginForm onSubmit={handleLogin} isLoading={isLoading} />

          <p className="mt-8 text-center text-sm text-muted">
            Don't have an account?{" "}
            <Link
              to="/auth/register"
              className="font-semibold text-primary hover:underline"
            >
              Create an account
            </Link>
          </p>

          <div className="mt-10 border-t border-border pt-6 text-center">
            <Link
              to="/auth/login"
              className="text-sm font-medium text-muted transition-colors hover:text-primary"
            >
              ← Back to Store
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LoginPage;
