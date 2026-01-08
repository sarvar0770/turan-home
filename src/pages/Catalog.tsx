import { Layout } from '@/components/layout/Layout';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useProducts } from '@/hooks/useProducts';
import { useSearchParams } from 'react-router-dom';

const Catalog = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const search = searchParams.get('search');
  
  const { data: products = [], isLoading } = useProducts(50, search || undefined);

  const categoryNames: Record<string, string> = {
    instruments: 'Инструменты',
    building: 'Строительные материалы',
    plumbing: 'Сантехника',
    electrical: 'Электротовары',
    home: 'Товары для дома и сада',
  };

  return (
    <Layout>
      <div className="container py-8 lg:py-12">
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
            {category ? categoryNames[category] || 'Каталог' : search ? `Поиск: ${search}` : 'Каталог товаров'}
          </h1>
          <p className="text-muted-foreground">
            {products.length > 0 ? `Найдено ${products.length} товаров` : 'Загрузка товаров...'}
          </p>
        </div>
        <ProductGrid products={products} isLoading={isLoading} />
      </div>
    </Layout>
  );
};

export default Catalog;
