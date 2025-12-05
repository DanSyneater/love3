import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { BANNERS } from '@/lib/products';

export default function HeroBanner() {
  return (
    <section className="relative h-96 md:h-[60vh] lg:h-[70vh] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={BANNERS.hero}
          alt="Colorful stationery collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>
      
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12 md:pb-16">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          All your faves,<br />one happy place
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-6 max-w-xl">
          Discover premium stationery from the world's best brands
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/products">
            <Button size="lg" className="font-semibold" data-testid="button-hero-shop">
              Shop Now
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur border-white/30 text-white" data-testid="button-hero-learn">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
