import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, Minus, Plus, ArrowLeft, Sparkles } from "lucide-react";
import { products } from "@/data/products";
import { useStore } from "@/store/useStore";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AIStylistDrawer from "@/components/AIStylistDrawer";
import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart, setCartOpen, toggleWishlist, isInWishlist } = useStore();

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart({
      product,
      quantity,
      size: selectedSize || product.sizes[0],
      color: selectedColor || product.colors[0],
    });
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />
      <AIStylistDrawer />

      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Breadcrumb */}
          <div className="py-4">
            <Link to="/shop" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-[0.1em]">
              <ArrowLeft size={14} />
              Back to Shop
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="aspect-[3/4] bg-muted overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                width={800}
                height={1024}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="py-4 lg:py-8"
            >
              <p className="text-xs text-muted-foreground uppercase tracking-[0.15em]">{product.brand}</p>
              <h1 className="font-display text-3xl lg:text-4xl font-bold text-foreground tracking-[-0.02em] mt-2">
                {product.name}
              </h1>
              <p className="text-xl font-display font-semibold text-foreground mt-3 tabular-nums">
                ${product.price}
              </p>
              <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                {product.description}
              </p>

              {/* Color */}
              <div className="mt-8">
                <p className="text-xs uppercase tracking-[0.15em] font-medium text-foreground mb-3">
                  Color — {selectedColor || product.colors[0]}
                </p>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-xs border transition-colors ${
                        (selectedColor || product.colors[0]) === color
                          ? "border-foreground text-foreground"
                          : "border-border text-muted-foreground hover:border-foreground"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.15em] font-medium text-foreground mb-3">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 flex items-center justify-center text-xs border transition-colors ${
                        (selectedSize || product.sizes[0]) === size
                          ? "border-foreground text-foreground bg-foreground text-background"
                          : "border-border text-muted-foreground hover:border-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.15em] font-medium text-foreground mb-3">Quantity</p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border border-border flex items-center justify-center text-foreground hover:border-foreground transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-medium tabular-nums w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border border-border flex items-center justify-center text-foreground hover:border-foreground transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex gap-3">
                <button onClick={handleAddToCart} className="btn-primary flex-1">
                  Add to Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`w-12 h-12 border flex items-center justify-center transition-colors ${
                    isInWishlist(product.id)
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-foreground hover:border-foreground"
                  }`}
                >
                  <Heart size={16} className={isInWishlist(product.id) ? "fill-current" : ""} />
                </button>
              </div>

              {/* AI suggestion */}
              <div className="mt-8 p-4 bg-accent/5 border border-accent/20 flex items-start gap-3">
                <Sparkles size={16} className="text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-accent font-medium uppercase tracking-[0.1em]">AI Suggestion</p>
                  <p className="text-sm text-foreground mt-1">
                    This pairs beautifully with our Cable Knit Sweater for a layered autumn look.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Related */}
          <section className="mt-24 mb-16">
            <h2 className="font-display text-2xl font-bold text-foreground tracking-[-0.02em] mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
