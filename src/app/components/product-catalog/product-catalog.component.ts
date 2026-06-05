import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-product-catalog',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-catalog.component.html',
  styleUrl: './product-catalog.component.css'
})
export class ProductCatalogComponent {
  constructor(protected productService: ProductService) {}

  selectCategory(category: string) {
    this.productService.selectedCategory.set(category);
  }

  setSortBy(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.productService.sortBy.set(value);
  }
}
