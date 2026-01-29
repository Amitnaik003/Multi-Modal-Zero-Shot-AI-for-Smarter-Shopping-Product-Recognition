import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext'; 
import { SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator'; 
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatPrice } from '@/data/products';
 
const CartSidebar = () => {
  const { state, removeItem, updateQuantity, clearCart } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="flex flex-col h-full">
        <SheetHeader className="pb-4">
          <SheetTitle className="font-display text-xl">Your Cart</SheetTitle>
        </SheetHeader>
        <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
          <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="font-display text-lg mb-2">Your cart is empty</h3>
          <p className="text-sm text-muted-foreground">
            Add items to get started
          </p>
        </div>
      </div>
    );
  }

  const freeDeliveryThreshold = 499;
  const remainingForFreeDelivery = freeDeliveryThreshold - state.total;

  return (
    <div className="flex flex-col h-full">
      <SheetHeader className="pb-4">
        <div className="flex items-center justify-between">
          <SheetTitle className="font-display text-xl">
            Your Cart ({state.itemCount})
          </SheetTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCart}
            className="text-muted-foreground hover:text-destructive"
          >
            Clear all
          </Button>
        </div>
      </SheetHeader>

      {/* Free Delivery Progress */}
      {remainingForFreeDelivery > 0 ? (
        <div className="mb-4 p-3 bg-secondary/50 rounded-lg">
          <p className="text-sm text-muted-foreground">
            Add <span className="text-primary font-semibold">{formatPrice(remainingForFreeDelivery)}</span> more for FREE Delivery!
          </p>
          <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${Math.min(100, (state.total / freeDeliveryThreshold) * 100)}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="mb-4 p-3 bg-green-900/20 rounded-lg border border-green-800">
          <p className="text-sm text-green-400">🎉 You've unlocked FREE Delivery!</p>
        </div>
      )}

      <ScrollArea className="flex-1 -mx-6 px-6">
        <div className="space-y-4">
          {state.items.map((item) => (
            <div
              key={item.product.id}
              className="flex gap-4 p-3 rounded-lg bg-secondary/30"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm truncate mb-1">
                  {item.product.name}
                </h4>
                <p className="text-primary font-semibold">
                  {formatPrice(item.product.price)}
                </p>
                
                <div className="flex items-center gap-2 mt-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-8 text-center text-sm font-medium">
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 ml-auto text-muted-foreground hover:text-destructive"
                    onClick={() => removeItem(item.product.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="pt-4 mt-auto">
        <Separator className="mb-4" />
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatPrice(state.total)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Delivery</span>
            <span className={state.total >= freeDeliveryThreshold ? 'text-green-400' : ''}>
              {state.total >= freeDeliveryThreshold ? 'FREE' : '₹49'}
            </span>
          </div>
          <Separator />
          <div className="flex items-center justify-between font-semibold">
            <span>Total</span>
            <span className="text-lg gradient-text">
              {formatPrice(state.total + (state.total >= freeDeliveryThreshold ? 0 : 49))}
            </span>
          </div>
        </div>
        <Button className="w-full mt-4 btn-primary">
          Proceed to Checkout
        </Button>
        <p className="text-xs text-center text-muted-foreground mt-3">
          UPI, Cards, Net Banking, COD Available
        </p>
      </div>
    </div>
  );
};

export default CartSidebar;
