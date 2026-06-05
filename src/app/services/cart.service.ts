import { Injectable, signal, computed, effect } from '@angular/core';
import { Product, CartItem } from '../models/product';
import { ProductService } from './product.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Cart items reactive state
  readonly cartItems = signal<CartItem[]>([]);

  // Derived properties using signals computed values
  readonly totalItems = computed(() => 
    this.cartItems().reduce((total, item) => total + item.quantity, 0)
  );

  readonly subtotal = computed(() => 
    this.cartItems().reduce((total, item) => total + (item.product.price * item.quantity), 0)
  );

  readonly shipping = computed(() => 
    this.subtotal() >= 1000000 || this.subtotal() === 0 ? 0 : 25000
  );

  readonly tax = computed(() => 
    this.subtotal() * 0.18 // 18% Guinean TVA
  );

  readonly total = computed(() => 
    this.subtotal() + this.shipping()
  );

  constructor(private productService: ProductService) {
    // Load initial cart state from localStorage
    const savedCart = localStorage.getItem('angular_ecommerce_cart');
    if (savedCart) {
      try {
        this.cartItems.set(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart data from localStorage', e);
      }
    }

    // Automatically sync cart state to localStorage whenever it changes
    effect(() => {
      localStorage.setItem('angular_ecommerce_cart', JSON.stringify(this.cartItems()));
    });
  }

  addToCart(product: Product, quantity = 1): boolean {
    if (product.stock <= 0) return false;

    let added = false;
    this.cartItems.update(items => {
      const existingItemIndex = items.findIndex(item => item.product.id === product.id);

      if (existingItemIndex > -1) {
        const existingItem = items[existingItemIndex];
        const newQty = existingItem.quantity + quantity;
        
        // Ensure we don't exceed stock limit
        if (newQty <= product.stock) {
          const updatedItems = [...items];
          updatedItems[existingItemIndex] = {
            ...existingItem,
            quantity: newQty
          };
          added = true;
          return updatedItems;
        }
      } else {
        // New item
        if (quantity <= product.stock) {
          added = true;
          return [...items, { product, quantity }];
        }
      }
      return items;
    });

    return added;
  }

  updateQuantity(productId: number, quantity: number): boolean {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return true;
    }

    const product = this.productService.getProductById(productId);
    if (!product || quantity > product.stock) return false;

    this.cartItems.update(items => 
      items.map(item => 
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
    return true;
  }

  removeFromCart(productId: number) {
    this.cartItems.update(items => 
      items.filter(item => item.product.id !== productId)
    );
  }

  clearCart() {
    this.cartItems.set([]);
  }
}
