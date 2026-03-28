import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AIStylistDrawer from "@/components/AIStylistDrawer";
import { motion, AnimatePresence } from "framer-motion";

type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  const filtered = useMemo(() => {
    let items = [...products];
    if (selectedCategory !== "All") {
      items = items.filter((p) => p.category === selectedCategory);
    }
    if (searchParams.get("filter") === "new") {
      items = items.filter((p) => p.isNew);
    }
    items = items.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sortBy) {
      case "price-asc":
        items.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        items = items.filter((p) => p.isNew).concat(items.filter((p) => !p.isNew));
        break;
    }
    return items;
  }, [selectedCategory, sortBy, priceRange, searchParams]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />
      <AIStylistDrawer />

      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="py-8 lg:py-12">
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-foreground tracking-[-0.03em]">
              {selectedCategory === "All" ? "All Collections" : selectedCategory}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between border-y border-border py-4 mb-8">
            <div className="flex items-center gap-6 overflow-x-auto pb-1 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs uppercase tracking-[0.15em] font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === cat ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4 shrink-0 ml-4">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-medium text-foreground lg:hidden"
              >
                <SlidersHorizontal size={14} />
                Filter
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs uppercase tracking-[0.15em] font-medium text-foreground outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low</option>
                <option value="price-desc">Price: High</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>

          <div className="flex gap-12">
            {/* Filters sidebar (desktop) */}
            <aside className="hidden lg:block w-48 shrink-0 space-y-8">
              <div>
                <h3 className="text-xs uppercase tracking-[0.15em] font-medium text-foreground mb-3">Price</h3>
                <div className="space-y-2">
                  {[
                    { label: "Under $300", range: [0, 300] as [number, number] },
                    { label: "$300 – $500", range: [300, 500] as [number, number] },
                    { label: "$500 – $800", range: [500, 800] as [number, number] },
                    { label: "$800+", range: [800, 10000] as [number, number] },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => setPriceRange(opt.range)}
                      className={`block text-sm transition-colors ${
                        priceRange[0] === opt.range[0] && priceRange[1] === opt.range[1]
                          ? "text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                  <button
                    onClick={() => setPriceRange([0, 1000])}
                    className="text-xs text-accent hover:underline mt-2"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </aside>

            {/* Grid */}
            <div className="flex-1">
              {filtered.length === 0 ? (
                <div className="py-24 text-center">
                  <p className="text-muted-foreground text-sm">No products match your filters</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
                  {filtered.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile filters */}
      <AnimatePresence>
        {filtersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
              onClick={() => setFiltersOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-card p-6 border-t border-border lg:hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-lg font-semibold">Filters</h3>
                <button onClick={() => setFiltersOpen(false)}>
                  <X size={18} />
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { label: "All Prices", range: [0, 1000] as [number, number] },
                  { label: "Under $300", range: [0, 300] as [number, number] },
                  { label: "$300 – $500", range: [300, 500] as [number, number] },
                  { label: "$500+", range: [500, 10000] as [number, number] },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => {
                      setPriceRange(opt.range);
                      setFiltersOpen(false);
                    }}
                    className={`block w-full text-left py-2 text-sm border-b border-border ${
                      priceRange[0] === opt.range[0] ? "text-foreground font-medium" : "text-muted-foreground"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="mt-16">
        <Footer />
      </div>
    </div>
  );
}
