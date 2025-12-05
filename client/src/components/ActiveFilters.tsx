import { X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { FilterState } from './ProductFilters';

interface ActiveFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export default function ActiveFilters({ filters, onChange }: ActiveFiltersProps) {
  const removeFilter = (type: string, value?: string) => {
    switch (type) {
      case 'brand':
        onChange({ ...filters, brands: filters.brands.filter((b) => b !== value) });
        break;
      case 'category':
        onChange({ ...filters, category: null });
        break;
      case 'price':
        onChange({ ...filters, priceRange: [0, 1000] });
        break;
      case 'penType':
        onChange({ ...filters, penType: undefined });
        break;
      case 'inkColor':
        onChange({ ...filters, inkColor: undefined });
        break;
      case 'labelType':
        onChange({ ...filters, labelType: undefined });
        break;
      case 'labelSize':
        onChange({ ...filters, labelSize: undefined });
        break;
    }
  };

  const hasFilters =
    filters.brands.length > 0 ||
    filters.category ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 1000 ||
    filters.penType ||
    filters.inkColor ||
    filters.labelType ||
    filters.labelSize;

  if (!hasFilters) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {filters.brands.map((brand) => (
        <Badge
          key={brand}
          variant="secondary"
          className="gap-1 cursor-pointer"
          onClick={() => removeFilter('brand', brand)}
          data-testid={`chip-brand-${brand.toLowerCase().replace(' ', '-')}`}
        >
          {brand}
          <X className="h-3 w-3" />
        </Badge>
      ))}

      {filters.category && (
        <Badge
          variant="secondary"
          className="gap-1 cursor-pointer"
          onClick={() => removeFilter('category')}
          data-testid="chip-category"
        >
          {filters.category}
          <X className="h-3 w-3" />
        </Badge>
      )}

      {(filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) && (
        <Badge
          variant="secondary"
          className="gap-1 cursor-pointer"
          onClick={() => removeFilter('price')}
          data-testid="chip-price"
        >
          R{filters.priceRange[0]} - R{filters.priceRange[1]}
          <X className="h-3 w-3" />
        </Badge>
      )}

      {filters.penType && (
        <Badge
          variant="secondary"
          className="gap-1 cursor-pointer"
          onClick={() => removeFilter('penType')}
          data-testid="chip-pen-type"
        >
          {filters.penType}
          <X className="h-3 w-3" />
        </Badge>
      )}

      {filters.inkColor && (
        <Badge
          variant="secondary"
          className="gap-1 cursor-pointer"
          onClick={() => removeFilter('inkColor')}
          data-testid="chip-ink-color"
        >
          {filters.inkColor}
          <X className="h-3 w-3" />
        </Badge>
      )}

      {filters.labelType && (
        <Badge
          variant="secondary"
          className="gap-1 cursor-pointer"
          onClick={() => removeFilter('labelType')}
          data-testid="chip-label-type"
        >
          {filters.labelType}
          <X className="h-3 w-3" />
        </Badge>
      )}

      {filters.labelSize && (
        <Badge
          variant="secondary"
          className="gap-1 cursor-pointer"
          onClick={() => removeFilter('labelSize')}
          data-testid="chip-label-size"
        >
          {filters.labelSize}
          <X className="h-3 w-3" />
        </Badge>
      )}
    </div>
  );
}
