import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/store/useStore";
import type { Product } from "@/data/products";
import { motion } from "framer-motion";

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const [hovered, setHovered] = useState(false);
  const { toggleWishlist, isInWishlist, addToCart, setCartOpen } = useStore();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      product,
      quantity: 1,
      size: product.sizes[Math.floor(product.sizes.length / 2)],
      color: product.colors[0],
    });
    setCartOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/product/${product.id}`}
        className="group block"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="relative overflow-hidden bg-muted aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={800}
            height={1024}
            className={`w-full h-full object-cover transition-all duration-700 ease-luxury ${
              hovered ? "scale-105 brightness-90" : "scale-100"
            }`}
          />
          {/* Labels */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="bg-foreground text-background text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 font-medium">
                New
              </span>
            )}
            {product.isTrending && (
              <span className="bg-accent text-accent-foreground text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 font-medium">
                Trending
              </span>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
            }}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-card/80 backdrop-blur-sm transition-opacity duration-300 opacity-0 group-hover:opacity-100"
            aria-label="Add to wishlist"
          >
            <Heart
              size={14}
              className={isInWishlist(product.id) ? "fill-foreground text-foreground" : "text-foreground"}
            />
          </button>

          {/* Quick Add */}
          <motion.button
            onClick={handleQuickAdd}
            initial={{ y: 20, opacity: 0 }}
            animate={hovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-3 left-3 right-3 bg-foreground text-background text-xs uppercase tracking-[0.15em] font-medium py-3 flex items-center justify-center gap-2"
          >
            <ShoppingBag size={13} />
            Quick Add
          </motion.button>
        </div>

        {/* Info */}
        <div className="mt-3 space-y-1">
          <p className="text-xs text-muted-foreground uppercase tracking-[0.1em]">{product.brand}</p>
          <h3 className="text-sm font-medium text-foreground">{product.name}</h3>
          <p className="text-sm text-foreground tabular-nums">${product.price}</p>
        </div>
      </Link>
    </motion.div>
  );
}
