import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Mail } from 'lucide-react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: 'Thanks for subscribing!',
        description: 'You\'ll be the first to know about new products and deals.',
      });
      setEmail('');
    }
  };

  return (
    <section className="py-16 bg-love-pink-light">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Stay in the Loop</h2>
        <p className="text-muted-foreground mb-6">
          Get exclusive deals, new arrivals, and stationery inspiration delivered to your inbox
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-background"
            required
            data-testid="input-newsletter-email"
          />
          <Button type="submit" data-testid="button-newsletter-submit">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
