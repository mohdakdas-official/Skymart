import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Sun,
  Moon,
  LogOut,
  CircleUser,
  Menu,
  X,
} from "lucide-react";
import { useTheme } from "../../theme/useTheme";
import { useSelector, useDispatch } from "react-redux";
import { selectCartCount } from "../../store/slices/cartSlice";
import { logout, selectUser } from "../../store/slices/authSlice";
import toast from "react-hot-toast";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const user = useSelector(selectUser);
  const cartCount = useSelector(selectCartCount);

  const { theme, setTheme } = useTheme();

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
  ];

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();

      closeMenu();
      toast.success("Logged out successfully.");

      navigate("/auth/login", { replace: true });
    } catch (error) {
      toast.error("Failed to logout. Please try again.");
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors duration-200 ${
      isActive ? "text-primary" : "text-muted hover:text-primary"
    }`;

  const iconButtonClass =
    "w-9 h-9 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center rounded-xl text-foreground bg-surface border border-border transition-colors cursor-pointer";

  return (
    <header className="w-full bg-background border-b border-border sticky top-0 z-100">
      <div className="max-w-400 mx-auto h-16 sm:h-18 px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          to="/home"
          className="flex items-center gap-2 shrink-0"
          onClick={closeMenu}
        >
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <ShoppingBag size={20} className="text-white" />
          </div>

          <span className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
            Sky<span className="text-primary">Mart</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.name} to={link.path} className={navLinkClass}>
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* User */}
          {user && (
            <div
              className="hidden sm:flex items-center gap-2 px-2 sm:px-3 h-10 max-w-40 lg:max-w-52 rounded-xl bg-surface border border-border"
              title={user.fullName}
            >
              <div className="w-7 h-7 shrink-0 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CircleUser size={18} />
              </div>

              <span className="text-sm font-medium text-foreground truncate">
                {user.fullName}
              </span>
            </div>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch Theme to ${theme === "light" ? "dark" : "light"}`}
            title={`Switch Theme to ${theme === "light" ? "dark" : "light"}`}
            className={iconButtonClass}
          >
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label="Shopping cart"
            title="Shopping Cart"
            className={`relative ${iconButtonClass}`}
          >
            <ShoppingBag size={19} />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Logout */}
          <button
            aria-label="Logout"
            title="Logout"
            onClick={handleLogout}
            className={`${iconButtonClass} hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/30`}
          >
            <LogOut size={19} />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            className={`${iconButtonClass} md:hidden`}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-4">
          {/* User Information */}
          {user && (
            <div className="flex items-center gap-3 pb-3 border-b border-border">
              <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-primary/10 text-primary">
                <CircleUser size={22} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-muted">Signed in as</p>
                <p className="text-sm font-semibold text-foreground truncate">
                  {user.fullName}
                </p>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted hover:bg-surface hover:text-primary"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
