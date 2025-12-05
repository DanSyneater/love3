import ProductCard from '../ProductCard';
import { CartProvider } from '@/contexts/CartContext';
import { PRODUCTS } from '@/lib/products';

export default function ProductCardExample() {
  return (
    <CartProvider>
      <div className="max-w-sm">
        <ProductCard product={PRODUCTS[0]} />
      </div>
    </CartProvider>
  );
}
