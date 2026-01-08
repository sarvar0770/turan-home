import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useProducts } from '@/hooks/useProducts';

export function FeaturedProducts() {
  const { data: products = [], isLoading } = useProducts(8);

  return (
    <section className="py-16 lg:py-20">
      <div className="container">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Популярные товары
            </h2>
            <p className="text-muted-foreground">
              Лучшие предложения для вас
            </p>
          </div>
          <Button asChild variant="ghost" className="hidden md:flex">
            <Link to="/catalog">
              Смотреть все
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <ProductGrid products={products} isLoading={isLoading} />

        <div className="mt-8 text-center md:hidden">
          <Button asChild variant="outline">
            <Link to="/catalog">
              Смотреть все товары
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
