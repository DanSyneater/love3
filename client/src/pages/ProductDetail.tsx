import { useState } from 'react';
import { useParams, Link } from 'wouter';
import { Star, ChevronRight, ShoppingCart } from 'lucide-react';
import Layout from '@/components/Layout';
import ProductCard from '@/components/ProductCard';
import QuantitySelector from '@/components/QuantitySelector';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useCart } from '@/contexts/CartContext';
import { PRODUCTS, CATEGORIES } from '@/lib/products';
import { useToast } from '@/hooks/use-toast';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();
  const { toast } = useToast();

  // todo: remove mock functionality - fetch product from API
  const product = PRODUCTS.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link href="/products">
            <Button>Back to Products</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const category = CATEGORIES.find((c) => c.id === product.category);
  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const images = [product.image, product.image, product.image, product.image];

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
      });
    }
    toast({
      title: 'Added to cart',
      description: `${quantity}x ${product.name} added to your cart`,
    });
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground" data-testid="link-breadcrumb-home">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <Link href={`/products?category=${product.category}`} className="hover:text-foreground" data-testid="link-breadcrumb-category">
            {category?.name}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground" data-testid="text-breadcrumb-product">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-4">
            <div className="aspect-square rounded-md overflow-hidden bg-muted/30">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                  data-testid={`button-thumbnail-${index}`}
                >
                  <img src={img} alt={`${product.name} view ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase text-muted-foreground tracking-wide mb-1">
                {product.brand}
              </p>
              <h1 className="text-3xl font-bold" data-testid="text-product-name">{product.name}</h1>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < product.rating ? 'text-love-yellow fill-love-yellow' : 'text-muted'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">(24 reviews)</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold" data-testid="text-product-price">R{product.price}</span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  R{product.originalPrice}
                </span>
              )}
            </div>

            <p className="text-muted-foreground" data-testid="text-product-description">
              {product.description}
            </p>

            <div className="flex items-center gap-4">
              <QuantitySelector quantity={quantity} onChange={setQuantity} />
              <Button size="lg" className="flex-1" onClick={handleAddToCart} data-testid="button-add-to-cart">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
            </div>

            <Tabs defaultValue="specs" className="mt-8">
              <TabsList className="w-full">
                <TabsTrigger value="specs" className="flex-1" data-testid="tab-specs">
                  Specifications
                </TabsTrigger>
                <TabsTrigger value="reviews" className="flex-1" data-testid="tab-reviews">
                  Reviews
                </TabsTrigger>
              </TabsList>

              <TabsContent value="specs" className="mt-4">
                <Card className="p-4">
                  <dl className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Brand</dt>
                      <dd className="font-medium">{product.brand}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Category</dt>
                      <dd className="font-medium capitalize">{product.category}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">SKU</dt>
                      <dd className="font-medium">{product.sku}</dd>
                    </div>
                    {product.penType && (
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Pen Type</dt>
                        <dd className="font-medium">{product.penType}</dd>
                      </div>
                    )}
                    {product.inkColor && (
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Ink Color</dt>
                        <dd className="font-medium">{product.inkColor}</dd>
                      </div>
                    )}
                  </dl>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="mt-4">
                <Card className="p-4">
                  <div className="flex gap-4">
                    <Avatar>
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">Jane Doe</span>
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 text-love-yellow fill-love-yellow" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Absolutely love this product! The quality is excellent and it writes so smoothly.
                        Would definitely recommend to anyone looking for premium stationery.
                      </p>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
