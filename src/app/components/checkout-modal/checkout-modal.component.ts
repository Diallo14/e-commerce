import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UiService } from '../../services/ui.service';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';
import { OrderDetails } from '../../models/product';

@Component({
  selector: 'app-checkout-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout-modal.component.html',
  styleUrl: './checkout-modal.component.css'
})
export class CheckoutModalComponent {
  readonly currentStep = signal<number>(1);
  readonly orderRef = signal<string>('');

  // Toutes les communes de Conakry + villes principales de Guinée
  readonly communes = [
    // Conakry
    'Kaloum', 'Dixinn', 'Ratoma', 'Matam', 'Matoto',
    // Banlieue de Conakry
    'Coyah', 'Dubréka', 'Forécariah', 'Conta Foulah',
    // Villes intérieures
    'Kindia', 'Mamou', 'Labé', 'Pita', 'Dalaba',
    'Kankan', 'Siguiri', 'Kouroussa', 'Mandiana',
    'Nzérékoré', 'Guéckédou', 'Macenta', 'Yomou',
    'Boké', 'Kamsar', 'Fria', 'Télimélé',
    'Faranah', 'Kissidougou', 'Dinguiraye'
  ];

  readonly orderData: OrderDetails = {
    fullName: '',
    email: '',
    deliveryCommune: '',
    deliveryAddress: '',
    paymentMethod: 'om',
    phoneNumber: ''
  };

  constructor(
    protected uiService: UiService,
    protected cartService: CartService,
    private productService: ProductService
  ) {}

  isStep1Valid(): boolean {
    return !!(
      this.orderData.fullName &&
      this.orderData.email &&
      this.orderData.deliveryCommune &&
      this.orderData.deliveryAddress
    );
  }

  isStep2Valid(): boolean {
    if (this.orderData.paymentMethod === 'delivery') return true;
    return !!(this.orderData.phoneNumber && this.orderData.phoneNumber.length >= 9);
  }

  nextStep() {
    if (this.currentStep() === 1 && this.isStep1Valid()) {
      this.currentStep.set(2);
    } else if (this.currentStep() === 2 && this.isStep2Valid()) {
      this.completeOrder();
    }
  }

  prevStep() {
    if (this.currentStep() > 1) {
      this.currentStep.update(s => s - 1);
    }
  }

  completeOrder() {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    this.orderRef.set(`GN-${randomNum}`);
    const items = this.cartService.cartItems();
    items.forEach(item => {
      this.productService.updateStock(item.product.id, -item.quantity);
    });
    this.cartService.clearCart();
    this.currentStep.set(3);
  }

  getPaymentLabel(): string {
    switch (this.orderData.paymentMethod) {
      case 'om': return 'Orange Money';
      case 'momo': return 'MTN MoMo';
      case 'delivery': return 'Paiement à la livraison';
      default: return '';
    }
  }

  closeCheckout() {
    this.uiService.closeCheckout();
    this.currentStep.set(1);
    this.orderData.fullName = '';
    this.orderData.email = '';
    this.orderData.deliveryCommune = '';
    this.orderData.deliveryAddress = '';
    this.orderData.paymentMethod = 'om';
    this.orderData.phoneNumber = '';
  }
}
