import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import AIStylistDrawer from "@/components/AIStylistDrawer";
import { useStore } from "@/store/useStore";
import ProductCard from "@/components/ProductCard";
import { Heart } from "lucide-react";

export default function Wishlist() {
  const { wishlist } = useStore();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />
      <AIStylistDrawer />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="py-8 lg:py-12">
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-foreground tracking-[-0.03em]">
              Wishlist
            </h1>
            <p className="text-sm text-muted-foreground mt-2">{wishlist.length} saved pieces</p>
          </div>
          {wishlist.length === 0 ? (
            <div className="py-24 text-center">
              <Heart size={40} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground">Your wishlist is empty</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-16">
              {wishlist.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
