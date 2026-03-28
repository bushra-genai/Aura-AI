import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingBag, Heart, User, Sparkles, Menu, X } from "lucide-react";
import { useStore } from "@/store/useStore";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { setCartOpen, setStylistOpen, cartCount, wishlist } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "New In", href: "/shop?filter=new" },
    { label: "Women", href: "/shop?category=Dresses" },
    { label: "Men", href: "/shop?category=Blazers" },
    { label: "Accessories", href: "/shop?category=Accessories" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-luxury ${
          scrolled
            ? "bg-card/90 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Left: Menu + Nav */}
            <div className="flex items-center gap-8">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden text-foreground"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <nav className="hidden lg:flex items-center gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="text-xs uppercase tracking-[0.15em] font-medium text-foreground hover:text-muted-foreground transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Center: Logo */}
            <Link to="/" className="font-display text-2xl lg:text-3xl font-bold tracking-[-0.04em] text-foreground">
              AURA
            </Link>

            {/* Right: Actions */}
            <div className="flex items-center gap-5">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-foreground hover:text-muted-foreground transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
              <button
                onClick={() => setStylistOpen(true)}
                className="hidden sm:flex items-center gap-1.5 text-accent text-xs uppercase tracking-[0.15em] font-medium hover:opacity-80 transition-opacity"
              >
                <Sparkles size={16} />
                <span className="hidden md:inline">AI Stylist</span>
              </button>
              <Link to="/wishlist" className="relative text-foreground hover:text-muted-foreground transition-colors">
                <Heart size={18} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-foreground text-background text-[9px] font-medium flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <Link to="/profile" className="hidden sm:block text-foreground hover:text-muted-foreground transition-colors">
                <User size={18} />
              </Link>
              <button
                onClick={() => setCartOpen(true)}
                className="relative text-foreground hover:text-muted-foreground transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={18} />
                {cartCount() > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-foreground text-background text-[9px] font-medium flex items-center justify-center">
                    {cartCount()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-border bg-card overflow-hidden"
            >
              <div className="container mx-auto px-6 lg:px-12 py-4">
                <input
                  type="text"
                  placeholder="Search collections, products..."
                  className="w-full bg-transparent text-sm font-body text-foreground placeholder:text-muted-foreground outline-none"
                  autoFocus
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-card pt-20 px-8 lg:hidden"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-display font-semibold text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setStylistOpen(true);
                }}
                className="flex items-center gap-2 text-accent text-lg font-display font-semibold mt-4"
              >
                <Sparkles size={20} />
                AI Stylist
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
