import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { BRANDS, CATEGORIES, PEN_TYPES, INK_COLORS, LABEL_TYPES, LABEL_SIZES } from '@/lib/products';

export interface FilterState {
  search: string;
  brands: string[];
  category: string | null;
  priceRange: [number, number];
  penType?: string;
  inkColor?: string;
  labelType?: string;
  labelSize?: string;
}

interface ProductFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  showPenFilters?: boolean;
  showLabelFilters?: boolean;
}

export default function ProductFilters({
  filters,
  onChange,
  showPenFilters = false,
  showLabelFilters = false,
}: ProductFiltersProps) {
  const [localPrice, setLocalPrice] = useState<[number, number]>(filters.priceRange);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localPrice[0] !== filters.priceRange[0] || localPrice[1] !== filters.priceRange[1]) {
        onChange({ ...filters, priceRange: localPrice });
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [localPrice]);

  const handleBrandToggle = (brand: string) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onChange({ ...filters, brands: newBrands });
  };

  const handleCategorySelect = (category: string) => {
    onChange({
      ...filters,
      category: filters.category === category ? null : category,
    });
  };

  const clearAll = () => {
    onChange({
      search: '',
      brands: [],
      category: null,
      priceRange: [0, 1000],
      penType: undefined,
      inkColor: undefined,
      labelType: undefined,
      labelSize: undefined,
    });
    setLocalPrice([0, 1000]);
  };

  const activeFilterCount =
    filters.brands.length +
    (filters.category ? 1 : 0) +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0) +
    (filters.penType ? 1 : 0) +
    (filters.inkColor ? 1 : 0) +
    (filters.labelType ? 1 : 0) +
    (filters.labelSize ? 1 : 0);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="pl-9"
          data-testid="input-filter-search"
        />
      </div>

      {activeFilterCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearAll}
          className="w-full justify-center text-muted-foreground"
          data-testid="button-clear-filters"
        >
          Clear all filters ({activeFilterCount})
        </Button>
      )}

      <div>
        <h3 className="font-semibold mb-3">Brands</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {BRANDS.map((brand) => (
            <div key={brand} className="flex items-center gap-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={filters.brands.includes(brand)}
                onCheckedChange={() => handleBrandToggle(brand)}
                data-testid={`checkbox-brand-${brand.toLowerCase().replace(' ', '-')}`}
              />
              <Label htmlFor={`brand-${brand}`} className="text-sm cursor-pointer">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Badge
              key={cat.id}
              variant={filters.category === cat.id ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => handleCategorySelect(cat.id)}
              data-testid={`badge-category-${cat.id}`}
            >
              {cat.name}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Price Range</h3>
        <Slider
          value={localPrice}
          onValueChange={(value) => setLocalPrice(value as [number, number])}
          min={0}
          max={1000}
          step={10}
          className="mb-2"
          data-testid="slider-price"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>R{localPrice[0]}</span>
          <span>R{localPrice[1]}</span>
        </div>
      </div>

      {showPenFilters && (
        <>
          <div>
            <h3 className="font-semibold mb-3">Pen Type</h3>
            <div className="flex flex-wrap gap-2">
              {PEN_TYPES.map((type) => (
                <Badge
                  key={type}
                  variant={filters.penType === type ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => onChange({ ...filters, penType: filters.penType === type ? undefined : type })}
                  data-testid={`badge-pen-type-${type.toLowerCase().replace(' ', '-')}`}
                >
                  {type}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Ink Color</h3>
            <div className="flex flex-wrap gap-2">
              {INK_COLORS.map((color) => (
                <Badge
                  key={color}
                  variant={filters.inkColor === color ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => onChange({ ...filters, inkColor: filters.inkColor === color ? undefined : color })}
                  data-testid={`badge-ink-color-${color.toLowerCase()}`}
                >
                  {color}
                </Badge>
              ))}
            </div>
          </div>
        </>
      )}

      {showLabelFilters && (
        <>
          <div>
            <h3 className="font-semibold mb-3">Label Type</h3>
            <div className="flex flex-wrap gap-2">
              {LABEL_TYPES.map((type) => (
                <Badge
                  key={type}
                  variant={filters.labelType === type ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => onChange({ ...filters, labelType: filters.labelType === type ? undefined : type })}
                  data-testid={`badge-label-type-${type.toLowerCase()}`}
                >
                  {type}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Label Size</h3>
            <div className="flex flex-wrap gap-2">
              {LABEL_SIZES.map((size) => (
                <Badge
                  key={size}
                  variant={filters.labelSize === size ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => onChange({ ...filters, labelSize: filters.labelSize === size ? undefined : size })}
                  data-testid={`badge-label-size-${size}`}
                >
                  {size}
                </Badge>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
