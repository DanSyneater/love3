import { Link } from 'wouter';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function OrderConfirmation() {
  // todo: remove mock functionality - fetch order details from API
  const orderNumber = `LS${Date.now().toString().slice(-8)}`;
  const estimatedDelivery = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-ZA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-love-mint/20 mb-6">
          <CheckCircle className="h-10 w-10 text-love-mint" />
        </div>

        <h1 className="text-3xl font-bold mb-2">Thank You for Your Order!</h1>
        <p className="text-muted-foreground mb-8">
          Your order has been placed successfully. We'll send you an email confirmation shortly.
        </p>

        <Card className="p-6 text-left mb-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Order Number</p>
              <p className="font-semibold" data-testid="text-order-number">{orderNumber}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
              <p className="font-semibold" data-testid="text-delivery-date">{estimatedDelivery}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6 p-4 bg-muted/50 rounded-md">
            <Package className="h-8 w-8 text-primary" />
            <div>
              <p className="font-medium">Your order is being prepared</p>
              <p className="text-sm text-muted-foreground">We'll notify you when it ships</p>
            </div>
          </div>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/products">
            <Button size="lg" data-testid="button-continue-shopping">
              Continue Shopping
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Button variant="outline" size="lg" data-testid="button-track-order">
            Track Order
          </Button>
        </div>
      </div>
    </Layout>
  );
}
