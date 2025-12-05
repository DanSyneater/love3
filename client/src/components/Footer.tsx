import { Link } from 'wouter';
import { Heart } from 'lucide-react';

const SHOP_LINKS = [
  { href: '/products', label: 'All Products' },
  { href: '/pen-finder', label: 'Pen Finder' },
  { href: '/label-finder', label: 'Label Finder' },
  { href: '/products?new=true', label: 'New Arrivals' },
  { href: '/products?filter=brands', label: 'Featured Brands' },
];

const SUPPORT_LINKS = [
  { href: '#', label: 'Contact Us' },
  { href: '#', label: 'Shipping & Returns' },
  { href: '#', label: 'FAQ' },
];

export default function Footer() {
  return (
    <footer className="bg-card border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4" data-testid="link-footer-home">
              <Heart className="h-6 w-6 text-primary fill-primary" />
              <span className="text-lg font-bold">LoveStationery</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              All your faves, one happy place
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} LoveStationery, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
