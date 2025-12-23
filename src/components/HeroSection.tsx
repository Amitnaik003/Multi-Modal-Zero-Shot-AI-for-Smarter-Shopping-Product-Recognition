import { ArrowRight, Sparkles } from 'lucide-react';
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
          alt="Luxury shopping experience"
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
              New Collection 2024
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Discover
            <span className="gradient-text block">Luxury</span>
            Redefined
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-md">
            Explore our curated collection of 1000+ premium products. 
            From fashion to electronics, find everything you desire.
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
              <p className="text-3xl font-bold gradient-text">Free</p>
              <p className="text-sm text-muted-foreground">Shipping</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
