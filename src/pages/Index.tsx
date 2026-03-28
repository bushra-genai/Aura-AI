import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AIStylistDrawer from "@/components/AIStylistDrawer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Index = () => {
  const trending = products.filter((p) => p.isTrending || p.isNew).slice(0, 4);
  const featured = products.slice(0, 8);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />
      <AIStylistDrawer />

      <HeroSection />

      {/* Trending */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-8 lg:mb-12">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-2">Curated for you</p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground tracking-[-0.03em]">
                Trending Now
              </h2>
            </div>
            <Link
              to="/shop"
              className="hidden md:flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-foreground hover:text-muted-foreground transition-colors"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {trending.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Banner */}
      <section className="py-16 lg:py-24 bg-foreground">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="w-12 h-12 mx-auto mb-6 border border-accent/40 flex items-center justify-center shadow-ai">
              <Sparkles size={22} className="text-accent" />
            </div>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-background tracking-[-0.03em] text-balance">
              Style Intelligence,
              <br />
              <span className="text-accent">Personalized</span>
            </h2>
            <p className="text-background/60 mt-4 leading-relaxed">
              Upload a photo, chat with our AI stylist, and discover outfits curated for your unique style, body type, and color palette.
            </p>
            <Link to="/ai-stylist" className="btn-accent inline-flex items-center gap-2 mt-8">
              <Sparkles size={14} />
              Explore AI Stylist
            </Link>
          </motion.div>
        </div>
      </section>

      {/* All Products */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-8 lg:mb-12">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground tracking-[-0.03em]">
              The Collection
            </h2>
            <Link
              to="/shop"
              className="hidden md:flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-foreground hover:text-muted-foreground transition-colors"
            >
              Shop All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
