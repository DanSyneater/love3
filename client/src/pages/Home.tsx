import Layout from '@/components/Layout';
import HeroBanner from '@/components/HeroBanner';
import BrandTicker from '@/components/BrandTicker';
import CategoryGrid from '@/components/CategoryGrid';
import NewsletterSignup from '@/components/NewsletterSignup';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS } from '@/lib/products';

export default function Home() {
  // todo: remove mock functionality - fetch featured products from API
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <Layout>
      <HeroBanner />
      <BrandTicker />
      <CategoryGrid />
      
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">Featured Products</h2>
        <p className="text-muted-foreground text-center mb-8">Our most loved stationery picks</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <NewsletterSignup />
    </Layout>
  );
}
