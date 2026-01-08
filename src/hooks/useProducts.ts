import { useQuery } from '@tanstack/react-query';
import { fetchProducts, fetchProductByHandle, ShopifyProduct } from '@/lib/shopify';

export function useProducts(first: number = 50, query?: string) {
  return useQuery({
    queryKey: ['products', first, query],
    queryFn: () => fetchProducts(first, query),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useProductByHandle(handle: string) {
  return useQuery({
    queryKey: ['product', handle],
    queryFn: () => fetchProductByHandle(handle),
    enabled: !!handle,
    staleTime: 1000 * 60 * 5,
  });
}

// Category filter helper
export function filterProductsByCategory(products: ShopifyProduct[], category: string): ShopifyProduct[] {
  const categoryKeywords: Record<string, string[]> = {
    'instruments': ['инструмент', 'молоток', 'отвёртка', 'дрель', 'пила', 'ключ', 'tool'],
    'building': ['строительн', 'кирпич', 'цемент', 'гипс', 'смесь', 'материал'],
    'plumbing': ['сантехник', 'кран', 'труба', 'смеситель', 'унитаз', 'раковина'],
    'electrical': ['электр', 'провод', 'кабель', 'розетка', 'выключатель', 'лампа'],
    'home': ['дом', 'сад', 'огород', 'полив', 'газон', 'мебель'],
  };

  const keywords = categoryKeywords[category] || [];
  
  if (keywords.length === 0) return products;

  return products.filter(product => {
    const title = product.node.title.toLowerCase();
    const description = product.node.description.toLowerCase();
    return keywords.some(keyword => 
      title.includes(keyword) || description.includes(keyword)
    );
  });
}
