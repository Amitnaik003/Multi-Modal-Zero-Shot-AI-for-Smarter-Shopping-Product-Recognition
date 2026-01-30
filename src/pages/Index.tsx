import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategoryFilter from '@/components/CategoryFilter';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import Footer from '@/components/Footer';
import { allProducts, searchProducts, getProductsByCategory } from '@/data/products';
import { Product, Category } from '@/types/product';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Package, Sparkles, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const PRODUCTS_PER_PAGE = 20;

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [aiSearchResults, setAISearchResults] = useState<Product[] | null>(null);
  const [aiSearchTerm, setAISearchTerm] = useState<string>('');
  const productsRef = useRef<HTMLDivElement>(null);

  const categoryParam = searchParams.get('category') as Category | null;

  // Filter products based on search, category, or AI results
  const filteredProducts = useMemo(() => {
    // If we have AI search results, use those
    if (aiSearchResults) {
      return aiSearchResults;
    }

    let products = allProducts;

    if (categoryParam) {
      products = getProductsByCategory(categoryParam);
    }

    if (searchQuery.trim()) {
      const searchResults = searchProducts(searchQuery);
      products = categoryParam
        ? searchResults.filter((p) => p.category === categoryParam)
        : searchResults;
    }

    return products;
  }, [categoryParam, searchQuery, aiSearchResults]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filteredProducts.slice(start, start + PRODUCTS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryParam, searchQuery, aiSearchResults]);

  const handleCategoryChange = (category: Category | null) => {
    setAISearchResults(null); // Clear AI results when changing category
    setAISearchTerm('');
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  const handleAISearch = useCallback((products: Product[], searchTerm: string) => {
    setAISearchResults(products);
    setAISearchTerm(searchTerm);
    setSearchParams({}); // Clear category filter
    setSearchQuery(''); // Clear text search
    setTimeout(() => {
      productsRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [setSearchParams]);

  const clearAISearch = useCallback(() => {
    setAISearchResults(null);
    setAISearchTerm('');
  }, []);

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Helmet>
        <title>BharatKart - AI-Powered Smart Shopping | Multi-Modal Product Recognition</title>
        <meta
          name="description"
          content="Experience AI-powered shopping with multi-modal zero-shot product recognition. Upload any product image and find similar items instantly. 1000+ authentic Indian products."
        />
        <meta name="keywords" content="ai shopping, product recognition, visual search, online shopping india, indian products, sarees, kurta, electronics" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header 
          onSearch={setSearchQuery} 
          searchQuery={searchQuery} 
          onAISearch={handleAISearch}
        />

        {/* Hero Section */}
        <div className="pt-24 lg:pt-32">
          <HeroSection onShopNow={scrollToProducts} />
        </div>

        {/* Products Section */}
        <main ref={productsRef} className="container-custom py-12">
          {/* AI Search Banner */}
          {aiSearchResults && (
            <div className="mb-8 bg-gradient-to-r from-primary/10 to-amber-500/10 border border-primary/20 rounded-xl p-4 animate-in fade-in slide-in-from-top-4">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">AI Product Recognition Results</p>
                    <p className="text-sm text-muted-foreground">
                      Showing {aiSearchResults.length} products matching "{aiSearchTerm}"
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearAISearch}
                  className="gap-1"
                >
                  <X className="h-4 w-4" />
                  Clear AI Search
                </Button>
              </div>
            </div>
          )}

          {/* Section Header */}
          <div className="text-center mb-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              {aiSearchResults ? (
                <>AI <span className="gradient-text">Search Results</span></>
              ) : (
                <>Our <span className="gradient-text">Collection</span></>
              )}
            </h2>
            <p className="text-muted-foreground">
              {aiSearchResults ? (
                `Found ${filteredProducts.length} similar products using AI recognition`
              ) : (
                `Browse ${filteredProducts.length.toLocaleString('en-IN')} amazing products`
              )}
            </p>
          </div>

          {/* Category Filter - Hide when showing AI results */}
          {!aiSearchResults && (
            <CategoryFilter
              selectedCategory={categoryParam}
              onCategoryChange={handleCategoryChange}
            />
          )}

          {/* Products Grid */}
          {paginatedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                {paginatedProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ProductCard
                      product={product}
                      onQuickView={handleQuickView}
                    />
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="border-border hover:border-primary"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>

                  {/* Page Numbers */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum: number;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }

                      return (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => handlePageChange(pageNum)}
                          className={
                            currentPage === pageNum
                              ? 'bg-primary text-primary-foreground shadow-gold'
                              : 'border-border hover:border-primary'
                          }
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                  </div>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="border-border hover:border-primary"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>

                  <span className="ml-4 text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-display text-xl mb-2">No products found</h3>
              <p className="text-muted-foreground">
                {aiSearchResults 
                  ? 'No matching products found for your image. Try a different image.'
                  : 'Try adjusting your search or filter criteria'
                }
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearchQuery('');
                  clearAISearch();
                  handleCategoryChange(null);
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </main>

        <Footer />

        {/* Product Modal */}
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </>
  );
};

export default Index;
