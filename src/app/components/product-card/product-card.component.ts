import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';
import { UiService } from '../../services/ui.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  product = input.required<Product>();

  constructor(
    private cartService: CartService,
    private uiService: UiService
  ) {}

  onAddToCart(event: Event) {
    event.stopPropagation(); // Prevent opening detail modal
    this.cartService.addToCart(this.product());
  }

  onViewDetail() {
    this.uiService.openProductDetail(this.product());
  }
}
