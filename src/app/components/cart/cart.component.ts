import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';
import { Subscription } from 'rxjs';

// Shopping cart component
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit, OnDestroy {
  items: CartItem[] = [];
  name = '';
  address = '';
  creditCard = '';
  total = 0;
  private cartSubscription?: Subscription;

  constructor(private cartService: CartService, private router: Router) {}

  // Load cart on init
  ngOnInit(): void {
    this.items = this.cartService.getCartItems();
    this.total = this.cartService.getTotal();
    
    this.cartSubscription = this.cartService.getCartItemsObservable().subscribe(items => {
      this.items = items;
      this.total = this.cartService.getTotal();
    });
  }

  ngOnDestroy(): void {
    this.cartSubscription?.unsubscribe();
  }

  // Remove item from cart
  removeItem(id: number) {
    const item = this.items.find(i => i.product.id === id);
    if (item) {
      this.cartService.removeFromCart(id);
      alert(`${item.product.name} removed from cart`);
    }
  }

  // Update item quantity
  updateQuantity(productId: number, quantity: number) {
    this.cartService.updateQuantity(productId, Number(quantity));
  }

  // Handle form submission
  onSubmit(form: NgForm) {
    if (form.invalid || this.items.length === 0) return;

    this.cartService.setCustomerName(this.name);

    this.router.navigate(['/confirmation'], {
      state: { total: this.total }
    });

    this.cartService.clearCart();
    form.resetForm();
  }
}
