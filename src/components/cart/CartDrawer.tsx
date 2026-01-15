import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ShoppingCart, Minus, Plus, Trash2, ExternalLink, Loader2, Package, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice } from "@/lib/shopify";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
export function CartDrawer() {
  const { 
    items, 
    isLoading,
    isOpen,
    setOpen,
    updateQuantity, 
    removeItem, 
    createCheckout,
    getTotalItems,
    getTotalPrice,
  } = useCartStore();
  
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();
  const currencyCode = items[0]?.price.currencyCode || 'KZT';
  
  // Bounce animation state
  const [isBouncing, setIsBouncing] = useState(false);
  const prevTotalItemsRef = useRef(totalItems);
  
  // Trigger bounce when items increase
  useEffect(() => {
    if (totalItems > prevTotalItemsRef.current) {
      setIsBouncing(true);
      const timer = setTimeout(() => setIsBouncing(false), 400);
      return () => clearTimeout(timer);
    }
    prevTotalItemsRef.current = totalItems;
  }, [totalItems]);

  const handleCheckout = async () => {
    try {
      const checkoutUrl = await createCheckout();
      if (checkoutUrl) {
        window.open(checkoutUrl, '_blank');
        setOpen(false);
      } else {
        toast.error('Не удалось создать заказ');
      }
    } catch (error) {
      console.error('Checkout failed:', error);
      toast.error('Ошибка при оформлении заказа');
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className={cn(
            "relative hover:bg-primary/10 transition-colors",
            isBouncing && "animate-cart-bounce"
          )}
        >
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <Badge className="absolute -top-2 -right-2 h-5 min-w-5 rounded-full px-1.5 flex items-center justify-center text-xs bg-accent text-accent-foreground font-bold animate-in zoom-in-50 duration-200">
              {totalItems > 99 ? '99+' : totalItems}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full p-0">
        {/* Header */}
        <div className="p-6 pb-4 bg-gradient-to-b from-primary/5 to-transparent">
          <SheetHeader>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-primary" />
              </div>
              <div>
                <SheetTitle className="text-xl">Корзина</SheetTitle>
                <SheetDescription className="text-sm">
                  {totalItems === 0 ? "Пока пусто" : `${totalItems} товар(ов)`}
                </SheetDescription>
              </div>
            </div>
          </SheetHeader>
        </div>

        <Separator />
        
        <div className="flex flex-col flex-1 min-h-0">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="text-center">
                <div className="h-24 w-24 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-6">
                  <ShoppingCart className="h-12 w-12 text-muted-foreground/50" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Корзина пуста</h3>
                <p className="text-muted-foreground text-sm max-w-[200px] mx-auto">
                  Добавьте товары из каталога, чтобы оформить заказ
                </p>
                <Button 
                  variant="outline" 
                  className="mt-6"
                  onClick={() => setOpen(false)}
                >
                  Перейти в каталог
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Scrollable items area */}
              <div className="flex-1 overflow-y-auto px-6 py-4 min-h-0">
                <div className="space-y-3">
                  {items.map((item, index) => {
                    const itemImage = item.product.node.images?.edges?.[0]?.node;
                    const itemTotal = parseFloat(item.price.amount) * item.quantity;
                    
                    return (
                      <div 
                        key={item.variantId} 
                        className="group flex gap-4 p-4 bg-card border border-border/50 rounded-xl hover:border-border hover:shadow-sm transition-all duration-200"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        {/* Product Image */}
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-muted/30">
                          {itemImage ? (
                            <img
                              src={itemImage.url}
                              alt={item.product.node.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Package className="h-8 w-8 text-muted-foreground/40" />
                            </div>
                          )}
                        </div>
                        
                        {/* Product Info */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <h4 className="font-medium text-sm line-clamp-2 leading-tight">
                              {item.product.node.title}
                            </h4>
                            {item.variantTitle !== 'Default Title' && (
                              <p className="text-xs text-muted-foreground mt-0.5">
                                {item.variantTitle}
                              </p>
                            )}
                          </div>
                          
                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-1 bg-muted/50 rounded-lg p-0.5">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 rounded-md hover:bg-background"
                                onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center text-sm font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 rounded-md hover:bg-background"
                                onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                            
                            {/* Price */}
                            <span className="font-bold text-primary">
                              {formatPrice(itemTotal.toString(), item.price.currencyCode)}
                            </span>
                          </div>
                        </div>
                        
                        {/* Delete Button */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 flex-shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => removeItem(item.variantId)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              {/* Fixed checkout section */}
              <div className="flex-shrink-0 p-6 pt-4 border-t bg-gradient-to-t from-muted/30 to-transparent">
                {/* Summary */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <span>Товаров в корзине</span>
                    <span>{totalItems} шт.</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Итого</span>
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(totalPrice.toString(), currencyCode)}
                    </span>
                  </div>
                </div>
                
                <Button 
                  onClick={handleCheckout}
                  className="w-full h-12 text-base font-semibold bg-accent hover:bg-accent/90 shadow-lg shadow-accent/20" 
                  size="lg"
                  disabled={items.length === 0 || isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Оформление...
                    </>
                  ) : (
                    <>
                      Оформить заказ
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
                
                <p className="text-xs text-center text-muted-foreground mt-3">
                  Безопасная оплата через Shopify
                </p>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
