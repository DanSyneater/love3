import { Link } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface OrderSummaryProps {
  subtotal: number;
  showCheckoutButton?: boolean;
}

export default function OrderSummary({ subtotal, showCheckoutButton = true }: OrderSummaryProps) {
  const shipping = 0;
  const taxRate = 0.15;
  const tax = subtotal * taxRate;
  const total = subtotal + shipping + tax;

  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
      
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span data-testid="text-subtotal">R{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Shipping</span>
          <span className="text-love-mint font-medium" data-testid="text-shipping">Free</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Tax (15%)</span>
          <span data-testid="text-tax">R{tax.toFixed(2)}</span>
        </div>
      </div>

      <Separator className="my-4" />

      <div className="flex justify-between font-bold text-lg">
        <span>Total</span>
        <span data-testid="text-total">R{total.toFixed(2)}</span>
      </div>

      {showCheckoutButton && (
        <Link href="/checkout">
          <Button className="w-full mt-6" size="lg" data-testid="button-checkout">
            Proceed to Checkout
          </Button>
        </Link>
      )}
    </Card>
  );
}
