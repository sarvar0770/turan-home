import { Link } from 'react-router-dom';
import { ShoppingCart, Eye, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShopifyProduct, formatPrice, CartItem } from '@/lib/shopify';
import { useCartStore } from '@/stores/cartStore';
import { toast } from 'sonner';

interface ProductCardProps {
  product: ShopifyProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { node } = product;
  const addItem = useCartStore((state) => state.addItem);
  const setOpen = useCartStore((state) => state.setOpen);
  
  const image = node.images.edges[0]?.node;
  const price = node.priceRange.minVariantPrice;
  const firstVariant = node.variants.edges[0]?.node;
  const isAvailable = firstVariant?.availableForSale ?? true;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!firstVariant) return;

    const cartItem: CartItem = {
      product,
      variantId: firstVariant.id,
      variantTitle: firstVariant.title,
      price: firstVariant.price,
      quantity: 1,
      selectedOptions: firstVariant.selectedOptions || [],
    };

    addItem(cartItem);
    toast.success('Товар добавлен в корзину', {
      position: 'top-center',
      action: {
        label: 'Открыть корзину',
        onClick: () => setOpen(true),
      },
    });
  };

  return (
    <Link to={`/product/${node.handle}`}>
      <Card className="group overflow-hidden border-border hover:border-primary/30 transition-all duration-300 hover:turan-shadow">
        <div className="relative aspect-square overflow-hidden bg-muted/30">
          {image ? (
            <img
              src={image.url}
              alt={image.altText || node.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted/50 to-muted">
              <Package className="h-12 w-12 text-muted-foreground/40" />
            </div>
          )}
          
          {!isAvailable && (
            <Badge variant="secondary" className="absolute top-2 right-2">
              Нет в наличии
            </Badge>
          )}

          {/* Overlay actions */}
          <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <Button
              size="icon"
              variant="secondary"
              className="h-10 w-10"
              onClick={handleAddToCart}
              disabled={!isAvailable}
            >
              <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button size="icon" variant="secondary" className="h-10 w-10">
              <Eye className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <CardContent className="p-4">
          <h3 className="font-medium text-sm line-clamp-2 min-h-[40px] group-hover:text-primary transition-colors">
            {node.title}
          </h3>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-lg font-bold text-primary">
              {formatPrice(price.amount, price.currencyCode)}
            </span>
            {isAvailable && (
              <Button
                size="sm"
                variant="ghost"
                className="text-accent hover:text-accent hover:bg-accent/10"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
