import CartItem from '../CartItem';
import { PRODUCTS } from '@/lib/products';

export default function CartItemExample() {
  const item = {
    id: PRODUCTS[0].id,
    name: PRODUCTS[0].name,
    brand: PRODUCTS[0].brand,
    price: PRODUCTS[0].price,
    image: PRODUCTS[0].image,
    quantity: 2,
  };

  return (
    <div className="max-w-lg bg-card p-4 rounded-md">
      <CartItem
        item={item}
        onUpdateQuantity={(id, qty) => console.log('Update quantity', id, qty)}
        onRemove={(id) => console.log('Remove item', id)}
      />
    </div>
  );
}
