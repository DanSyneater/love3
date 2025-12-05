import { useState } from 'react';
import ProductFilters, { type FilterState } from '../ProductFilters';

export default function ProductFiltersExample() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    brands: [],
    category: null,
    priceRange: [0, 1000],
  });

  return (
    <div className="max-w-xs">
      <ProductFilters filters={filters} onChange={setFilters} />
    </div>
  );
}
