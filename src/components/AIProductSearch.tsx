/**
 * Zero-Shot AI Product Search Component
 * 
 * This component implements ZERO-SHOT LEARNING for visual product recognition.
 * 
 * ZERO-SHOT CONCEPT:
 * - The AI model identifies products WITHOUT being trained on our catalog
 * - No fine-tuning or domain-specific training data is used
 * - The model relies purely on pre-trained general knowledge
 * - Products are classified "out of the box" based on visual features
 * 
 * Flow: Upload Image → AI Recognition (Zero-Shot) → Search Catalog
 */

import { useState, useRef, useCallback } from 'react';
import { Camera, Upload, Sparkles, X, Search, Loader2, ImageIcon, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Product } from '@/types/product';
import { searchProducts, allProducts } from '@/data/products';

interface ProductRecognitionResult {
  identified: boolean;
  productName?: string;
  category?: string;
  description?: string;
  searchTerms?: string[];
  attributes?: {
    color?: string;
    material?: string;
    brand?: string;
    style?: string;
  };
  confidence?: number;
  alternatives?: string[];
  reason?: string;
}

interface AIProductSearchProps {
  onProductsFound: (products: Product[], searchTerm: string) => void;
}

const AIProductSearch = ({ onProductsFound }: AIProductSearchProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [recognitionResult, setRecognitionResult] = useState<ProductRecognitionResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image under 10MB",
          variant: "destructive"
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        setPreviewImage(base64);
        setRecognitionResult(null);
      };
      reader.readAsDataURL(file);
    }
  }, [toast]);

  /**
   * Zero-Shot Image Processing
   * Sends image to AI for recognition WITHOUT any training examples.
   * The AI uses only its pre-trained knowledge to identify the product.
   */
  const processImage = useCallback(async () => {
    if (!previewImage) return;

    setIsProcessing(true);
    setRecognitionResult(null);

    try {
      // Zero-shot inference: No examples provided, pure model knowledge
      const { data, error } = await supabase.functions.invoke('recognize-product', {
        body: { imageBase64: previewImage }
      });

      if (error) {
        throw new Error(error.message);
      }

      if (!data.success) {
        throw new Error(data.error || 'Failed to recognize product');
      }

      setRecognitionResult(data.data);

      if (data.data.identified) {
        toast({
          title: "Product Identified! 🎯",
          description: `Found: ${data.data.productName}`,
        });
      }

    } catch (error) {
      console.error('Recognition error:', error);
      toast({
        title: "Recognition Failed",
        description: error instanceof Error ? error.message : "Could not analyze the image",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  }, [previewImage, toast]);

  const searchForProducts = useCallback(() => {
    if (!recognitionResult?.identified) return;

    const searchTerms = [
      recognitionResult.productName,
      recognitionResult.category,
      ...(recognitionResult.searchTerms || []),
      recognitionResult.attributes?.style,
      recognitionResult.attributes?.material,
    ].filter(Boolean) as string[];

    // Search using multiple terms
    let foundProducts: Product[] = [];
    
    for (const term of searchTerms) {
      const results = searchProducts(term);
      foundProducts = [...foundProducts, ...results];
    }

    // Also filter by category if identified
    if (recognitionResult.category) {
      const categoryProducts = allProducts.filter(
        p => p.category === recognitionResult.category
      );
      foundProducts = [...foundProducts, ...categoryProducts];
    }

    // Remove duplicates and limit
    const uniqueProducts = Array.from(
      new Map(foundProducts.map(p => [p.id, p])).values()
    ).slice(0, 50);

    onProductsFound(uniqueProducts, recognitionResult.productName || 'AI Search');
    setIsOpen(false);
    resetState();

    toast({
      title: "Search Complete",
      description: `Found ${uniqueProducts.length} similar products`,
    });
  }, [recognitionResult, onProductsFound, toast]);

  const resetState = useCallback(() => {
    setPreviewImage(null);
    setRecognitionResult(null);
    setIsProcessing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    resetState();
  }, [resetState]);

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 text-primary-foreground gap-2"
      >
        <Sparkles className="h-4 w-4" />
        <span className="hidden sm:inline">AI Search</span>
        <Camera className="h-4 w-4 sm:hidden" />
      </Button>

      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Product Recognition
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
              Upload an image and our AI will identify the product and find similar items
            </p>
          </DialogHeader>

          <div className="space-y-4">
            {/* Upload Area */}
            {!previewImage ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-muted-foreground/30 rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors group"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="p-4 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                    <Upload className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Click to upload an image</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      PNG, JPG, WEBP up to 10MB
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-full h-64 object-contain rounded-xl bg-muted"
                />
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute top-2 right-2"
                  onClick={resetState}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />

            {/* Process Button */}
            {previewImage && !recognitionResult && (
              <Button
                onClick={processImage}
                disabled={isProcessing}
                className="w-full gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing Image...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Identify Product
                  </>
                )}
              </Button>
            )}

            {/* Recognition Result */}
            {recognitionResult && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                {/* Zero-Shot AI Badge - Indicates results from pre-trained model without specific training */}
                <div className="flex items-center justify-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/20 via-amber-500/30 to-primary/20 border border-primary/40 rounded-full animate-pulse-glow relative overflow-hidden">
                    {/* Shimmer overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer bg-[length:200%_100%]" />
                    <Zap className="h-4 w-4 text-primary animate-pulse relative z-10" />
                    <span className="text-sm font-semibold bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent relative z-10">
                      Zero-Shot AI
                    </span>
                    <span className="text-xs text-muted-foreground relative z-10">• No training required</span>
                  </div>
                </div>

                {recognitionResult.identified ? (
                  <>
                    <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">
                            {recognitionResult.productName}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {recognitionResult.description}
                          </p>
                        </div>
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {Math.round((recognitionResult.confidence || 0) * 100)}% match
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-3">
                        <Badge>{recognitionResult.category}</Badge>
                        {recognitionResult.attributes?.color && (
                          <Badge variant="outline">{recognitionResult.attributes.color}</Badge>
                        )}
                        {recognitionResult.attributes?.material && (
                          <Badge variant="outline">{recognitionResult.attributes.material}</Badge>
                        )}
                        {recognitionResult.attributes?.style && (
                          <Badge variant="outline">{recognitionResult.attributes.style}</Badge>
                        )}
                      </div>

                      {recognitionResult.searchTerms && recognitionResult.searchTerms.length > 0 && (
                        <div className="mt-3">
                          <p className="text-xs text-muted-foreground mb-1">Search terms:</p>
                          <div className="flex flex-wrap gap-1">
                            {recognitionResult.searchTerms.map((term, i) => (
                              <span key={i} className="text-xs bg-muted px-2 py-1 rounded">
                                {term}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <Button onClick={searchForProducts} className="w-full gap-2">
                      <Search className="h-4 w-4" />
                      Find Similar Products
                    </Button>
                  </>
                ) : (
                  <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-4 text-center">
                    <ImageIcon className="h-8 w-8 text-destructive mx-auto mb-2" />
                    <p className="font-medium text-destructive">Could not identify product</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {recognitionResult.reason || 'Try uploading a clearer image of the product'}
                    </p>
                    <Button
                      variant="outline"
                      onClick={resetState}
                      className="mt-3"
                    >
                      Try Another Image
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Tips */}
            <div className="bg-muted/50 rounded-lg p-3 text-sm">
              <p className="font-medium mb-1">💡 Tips for better results:</p>
              <ul className="text-muted-foreground text-xs space-y-1">
                <li>• Use clear, well-lit images</li>
                <li>• Focus on a single product</li>
                <li>• Avoid blurry or cropped images</li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AIProductSearch;
