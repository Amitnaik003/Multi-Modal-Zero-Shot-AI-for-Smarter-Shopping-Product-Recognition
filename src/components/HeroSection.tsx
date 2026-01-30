import { ArrowRight, Sparkles, Truck, Shield, CreditCard, Camera, Brain } from 'lucide-react';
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
          {/* AI Badge */}
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 bg-primary/10 border border-primary/30 rounded-full">
            <Brain className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">
              AI-Powered Product Recognition
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Smart Shopping with
            <span className="gradient-text block">Multi-Modal AI</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-6 max-w-md">
            Upload any product image and our <span className="text-primary font-medium">Zero-Shot AI</span> will 
            instantly recognize it and find similar products from our 1000+ collection.
          </p>

          {/* AI Feature Highlight */}
          <div className="flex items-center gap-3 p-3 bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl mb-6">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Camera className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-sm">Visual Product Search</p>
              <p className="text-xs text-muted-foreground">Click "AI Search" to upload an image</p>
            </div>
            <Sparkles className="h-4 w-4 text-primary ml-auto animate-pulse" />
          </div>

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
          <div className="flex gap-8 mt-10 pt-6 border-t border-border/30">
            <div>
              <p className="text-2xl font-bold gradient-text">1000+</p>
              <p className="text-xs text-muted-foreground">Products</p>
            </div>
            <div>
              <p className="text-2xl font-bold gradient-text">10</p>
              <p className="text-xs text-muted-foreground">Categories</p>
            </div>
            <div>
              <p className="text-2xl font-bold gradient-text">Zero-Shot</p>
              <p className="text-xs text-muted-foreground">AI Recognition</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="absolute bottom-0 left-0 right-0 bg-card/90 backdrop-blur-sm border-t border-border">
        <div className="container-custom py-4">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Brain className="h-5 w-5 text-primary" />
              <span>AI Product Recognition</span>
            </div>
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
              <span>Secure Payments</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
