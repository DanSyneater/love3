import { BRANDS } from '@/lib/products';

export default function BrandTicker() {
  const duplicatedBrands = [...BRANDS, ...BRANDS];

  return (
    <section className="py-8 bg-muted/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <h2 className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Trusted Brands
        </h2>
      </div>
      
      <div className="relative">
        <div className="flex animate-scroll-left gap-8 w-max">
          {duplicatedBrands.map((brand, index) => (
            <div
              key={`${brand}-${index}`}
              className="flex-shrink-0 w-32 h-20 bg-background rounded-md flex items-center justify-center shadow-sm border hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer"
              data-testid={`brand-${brand.toLowerCase().replace(' ', '-')}-${index}`}
            >
              <span className="font-semibold text-sm text-foreground">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
