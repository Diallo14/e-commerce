import { Component, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiService } from '../../services/ui.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {
  // Local quantity selection
  readonly quantity = signal<number>(1);

  constructor(
    protected uiService: UiService,
    private cartService: CartService
  ) {
    // Reset quantity to 1 whenever a new product is selected
    effect(() => {
      const p = this.uiService.selectedProductForDetail();
      if (p) {
        this.quantity.set(1);
      }
    });
  }

  incrementQty() {
    const product = this.uiService.selectedProductForDetail();
    if (!product) return;
    if (this.quantity() < product.stock) {
      this.quantity.update(q => q + 1);
    }
  }

  decrementQty() {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  onAddToCart() {
    const product = this.uiService.selectedProductForDetail();
    if (!product) return;
    
    const success = this.cartService.addToCart(product, this.quantity());
    if (success) {
      this.uiService.closeProductDetail();
      this.uiService.openCart(); // Show cart drawer automatically
    }
  }

  onClose() {
    this.uiService.closeProductDetail();
  }
}
