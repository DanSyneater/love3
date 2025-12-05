import { Link } from 'wouter';
import { Star, Plus, ShoppingCart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import type { Product } from '@/lib/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
    });
  };

  return (
    <Link href={`/products/${product.id}`}>
      <Card
        className="group overflow-visible hover-elevate cursor-pointer h-full flex flex-col"
        data-testid={`card-product-${product.id}`}
      >
        <div className="relative aspect-square overflow-hidden rounded-t-md bg-muted/30">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <Badge className="bg-love-blue text-white" data-testid={`badge-new-${product.id}`}>
                NEW
              </Badge>
            )}
            {product.isSale && (
              <Badge className="bg-primary text-white" data-testid={`badge-sale-${product.id}`}>
                SALE
              </Badge>
            )}
          </div>

          <Button
            size="icon"
            className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 md:opacity-0 transition-opacity shadow-lg"
            onClick={handleAddToCart}
            data-testid={`button-quick-add-${product.id}`}
          >
            <Plus className="h-4 w-4" />
          </Button>

          <Button
            size="icon"
            variant="secondary"
            className="absolute bottom-2 right-2 md:hidden shadow-lg"
            onClick={handleAddToCart}
            data-testid={`button-mobile-add-${product.id}`}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-4 flex flex-col flex-1">
          <span className="text-xs uppercase text-muted-foreground tracking-wide">
            {product.brand}
          </span>
          <h3 className="font-medium mt-1 line-clamp-2 flex-1">{product.name}</h3>
          
          <div className="flex items-center gap-1 mt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${i < product.rating ? 'text-love-yellow fill-love-yellow' : 'text-muted'}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 mt-2">
            <span className="font-bold text-lg">R{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                R{product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
