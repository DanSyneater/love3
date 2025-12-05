import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import QuantitySelector from './QuantitySelector';
import type { CartItem as CartItemType } from '@/contexts/CartContext';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <div
      className="flex gap-4 py-4 border-b last:border-b-0"
      data-testid={`cart-item-${item.id}`}
    >
      <div className="w-20 h-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground uppercase">{item.brand}</p>
        <h3 className="font-medium truncate">{item.name}</h3>
        
        <div className="flex items-center gap-2 mt-1">
          <span className="font-bold">R{item.price}</span>
          {item.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              R{item.originalPrice}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between mt-3">
          <QuantitySelector
            quantity={item.quantity}
            onChange={(quantity) => onUpdateQuantity(item.id, quantity)}
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemove(item.id)}
            className="text-destructive hover:text-destructive"
            data-testid={`button-remove-${item.id}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="text-right flex-shrink-0">
        <p className="font-bold" data-testid={`text-item-subtotal-${item.id}`}>
          R{(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
    </div>
  );
}
