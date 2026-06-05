import { Injectable, signal, effect } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class UiService {
  // Global theme state
  readonly theme = signal<'light' | 'dark'>('light');

  // UI component states
  readonly isCartOpen = signal<boolean>(false);
  readonly isCheckoutOpen = signal<boolean>(false);
  readonly selectedProductForDetail = signal<Product | null>(null);

  constructor() {
    // Load theme from localStorage or system preference
    const savedTheme = localStorage.getItem('angular_ecommerce_theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      this.theme.set(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.theme.set(prefersDark ? 'dark' : 'light');
    }

    // Effect to apply the theme to the DOM
    effect(() => {
      const currentTheme = this.theme();
      document.documentElement.setAttribute('data-theme', currentTheme);
      localStorage.setItem('angular_ecommerce_theme', currentTheme);
    });
  }

  toggleTheme() {
    this.theme.update(t => t === 'light' ? 'dark' : 'light');
  }

  openCart() {
    this.isCartOpen.set(true);
  }

  closeCart() {
    this.isCartOpen.set(false);
  }

  toggleCart() {
    this.isCartOpen.update(v => !v);
  }

  openProductDetail(product: Product) {
    this.selectedProductForDetail.set(product);
  }

  closeProductDetail() {
    this.selectedProductForDetail.set(null);
  }

  openCheckout() {
    this.isCheckoutOpen.set(true);
    this.isCartOpen.set(false); // Close cart drawer when checking out
  }

  closeCheckout() {
    this.isCheckoutOpen.set(false);
  }
}
