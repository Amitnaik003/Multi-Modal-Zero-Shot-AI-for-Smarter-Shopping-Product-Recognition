import { ArrowRight, Sparkles, Truck, Shield, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBanner from '@/assets/hero-banner.jpg';

interface HeroSectionProps {
  onShopNow: () => void;
}

const HeroSection = ({ onShopNow }: HeroSectionProps) => {
  return (
    <section className="relative h-[70vh] min-h-[500px] max-h-[800px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Premium Indian shopping experience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container-custom h-full flex items-center">
        <div className="max-w-xl animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              🇮🇳 Made in India Collection
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            भारत का
            <span className="gradient-text block">Premium</span>
            Marketplace
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-md">
            Explore 1000+ authentic Indian products. From traditional sarees to modern electronics, 
            discover quality at unbeatable prices.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              className="btn-primary flex items-center gap-2 text-base"
              onClick={onShopNow}
            >
              Shop Now
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              className="border-primary/50 hover:bg-primary/10 text-base"
            >
              View Collections
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-border/30">
            <div>
              <p className="text-3xl font-bold gradient-text">1000+</p>
              <p className="text-sm text-muted-foreground">Products</p>
            </div>
            <div>
              <p className="text-3xl font-bold gradient-text">10</p>
              <p className="text-sm text-muted-foreground">Categories</p>
            </div>
            <div>
              <p className="text-3xl font-bold gradient-text">₹499</p>
              <p className="text-sm text-muted-foreground">Free Delivery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="absolute bottom-0 left-0 right-0 bg-card/90 backdrop-blur-sm border-t border-border">
        <div className="container-custom py-4">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Truck className="h-5 w-5 text-primary" />
              <span>Free Delivery on ₹499+</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Shield className="h-5 w-5 text-primary" />
              <span>100% Genuine Products</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CreditCard className="h-5 w-5 text-primary" />
              <span>Secure Payments (UPI/Cards)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
