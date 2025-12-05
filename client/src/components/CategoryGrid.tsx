import { Link } from 'wouter';
import { CATEGORIES } from '@/lib/products';
import { Card } from '@/components/ui/card';

export default function CategoryGrid() {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">Shop by Category</h2>
      <p className="text-muted-foreground text-center mb-8">Find exactly what you need</p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {CATEGORIES.map((category) => (
          <Link key={category.id} href={`/products?category=${category.id}`}>
            <Card
              className={`group overflow-hidden hover-elevate cursor-pointer ${category.color}`}
              data-testid={`card-category-${category.id}`}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-semibold text-lg">{category.name}</h3>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
