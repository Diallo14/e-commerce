import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { ProductCatalogComponent } from './components/product-catalog/product-catalog.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { CartDrawerComponent } from './components/cart-drawer/cart-drawer.component';
import { CheckoutModalComponent } from './components/checkout-modal/checkout-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    ProductCatalogComponent,
    ProductDetailComponent,
    CartDrawerComponent,
    CheckoutModalComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {}
