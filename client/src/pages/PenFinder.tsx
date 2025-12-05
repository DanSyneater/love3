import { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';
import Layout from '@/components/Layout';
import ProductFilters, { type FilterState } from '@/components/ProductFilters';
import ActiveFilters from '@/components/ActiveFilters';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { PRODUCTS, BANNERS } from '@/lib/products';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

export default function PenFinder() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    brands: [],
    category: 'writing',
    priceRange: [0, 1000],
    penType: undefined,
    inkColor: undefined,
  });
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // todo: remove mock functionality - fetch products from API
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter((product) => {
      if (product.category !== 'writing') return false;
      if (!product.name.toLowerCase().includes('pen') && !product.penType) return false;

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        if (
          !product.name.toLowerCase().includes(searchLower) &&
          !product.brand.toLowerCase().includes(searchLower)
        ) {
          return false;
        }
      }

      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false;
      }

      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }

      if (filters.penType && product.penType !== filters.penType) {
        return false;
      }

      if (filters.inkColor && product.inkColor !== filters.inkColor) {
        return false;
      }

      return true;
    });

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [filters, sortBy]);

  return (
    <Layout>
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={BANNERS.penFinder}
          alt="Pen Finder"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 w-full">
            <h1 className="text-3xl md:text-4xl font-bold text-white">Pen Finder</h1>
            <p className="text-white/80 mt-2">Find your perfect writing instrument</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <ProductFilters
                filters={filters}
                onChange={setFilters}
                showPenFilters
              />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden" data-testid="button-mobile-filters">
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <ProductFilters
                        filters={filters}
                        onChange={setFilters}
                        showPenFilters
                      />
                    </div>
                  </SheetContent>
                </Sheet>

                <p className="text-sm text-muted-foreground" data-testid="text-product-count">
                  {filteredProducts.length} pens found
                </p>
              </div>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                  <SelectTrigger className="w-40" data-testid="select-sort">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Top Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <ActiveFilters filters={filters} onChange={setFilters} />

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl font-medium mb-2">No pens found</p>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters to find your perfect pen
                </p>
                <Button
                  variant="outline"
                  onClick={() =>
                    setFilters({
                      search: '',
                      brands: [],
                      category: 'writing',
                      priceRange: [0, 1000],
                      penType: undefined,
                      inkColor: undefined,
                    })
                  }
                  data-testid="button-reset-filters"
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
