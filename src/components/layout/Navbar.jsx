import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Sun, Moon, LogOut, CircleUser } from "lucide-react";
import { useTheme } from "../../theme/useTheme";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectCartCount } from "../../store/slices/cartSlice";
import { logout, selectUser } from "../../store/slices/authSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector(selectUser);
  const { theme, setTheme } = useTheme();

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
  ];

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const cartCount = useSelector(selectCartCount);

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();

      toast.success("Logged out successfully.");

      navigate("/auth/login", { replace: true });
    } catch (error) {
      toast.error("Failed to logout. Please try again.");
    }
  };

  return (
    <header className="w-full bg-background border-b border-border sticky top-0 z-100">
      <div className="max-w-400 mx-auto h-18 px-6 lg:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link to="/home" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <ShoppingBag size={20} className="text-white" />
          </div>

          <span className="text-2xl font-extrabold text-foreground tracking-tight">
            Sky<span className="text-primary">Mart</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors duration-200 ${
                  isActive ? "text-primary" : "text-muted hover:text-primary"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <div
              className="flex items-center gap-3 px-3 h-10 rounded-xl bg-surface border border-border"
              title={user.fullName}
            >
              <div className="w-7 h-7 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CircleUser size={18} />
              </div>

              <span className="text-sm font-medium text-foreground">
                {user.fullName}
              </span>
            </div>
          ) : (
            <Link
              to="/auth/login"
              aria-label="Login"
              title="Login"
              className="w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl text-foreground bg-surface border border-border transition-colors"
            >
              <CircleUser size={20} />
            </Link>
          )}

          <button
            onClick={toggleTheme}
            aria-label={`Switch Theme to ${theme === "light" ? "dark" : "light"} `}
            title={`Switch Theme to ${theme === "light" ? "dark" : "light"} `}
            className="w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl text-foreground bg-surface border border-border transition-colors"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <Link
            to={"/cart"}
            aria-label="Shopping cart"
            title="Shopping Cart"
            className="relative w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl text-foreground bg-surface border border-border transition-colors"
          >
            <ShoppingBag size={20} />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            aria-label="Logout"
            title="Logout"
            onClick={handleLogout}
            className="relative w-10 h-10 cursor-pointer flex items-center justify-center rounded-xl text-foreground bg-surface hover:text-[rgb(248,113,113)] hover:bg-[#ef444433] border hover:border-[#ef44444d] border-border transition-colors"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
