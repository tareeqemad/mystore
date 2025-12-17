import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product';

// Cart item interface
export interface CartItem {
  product: Product;
  quantity: number;
}

// Service for managing cart state
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: CartItem[] = [];
  private customerName = '';
  private total = 0;
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);

  getCartItems(): CartItem[] {
    return this.items;
  }

  // Observable for cart changes
  getCartItemsObservable(): Observable<CartItem[]> {
    return this.cartItemsSubject.asObservable();
  }

  // Add product to cart
  addToCart(product: Product, quantity: number = 1): void {
    const existing = this.items.find(i => i.product.id === product.id);
    if (existing) {
      // Replace quantity if exists
      existing.quantity = quantity;
    } else {
      this.items.push({ product, quantity });
    }
    this.calculateTotal();
    this.cartItemsSubject.next([...this.items]);
  }

  // Remove product from cart
  removeFromCart(productId: number): void {
    this.items = this.items.filter(i => i.product.id !== productId);
    this.calculateTotal();
    this.cartItemsSubject.next([...this.items]);
  }

  // Update product quantity
  updateQuantity(productId: number, quantity: number): void {
    const item = this.items.find(i => i.product.id === productId);
    if (item) {
      item.quantity = quantity;
      this.calculateTotal();
      this.cartItemsSubject.next([...this.items]);
    }
  }

  // Clear all cart items
  clearCart(): void {
    this.items = [];
    this.total = 0;
    this.cartItemsSubject.next([]);
  }

  getTotal(): number {
    return this.total;
  }

  // Calculate cart total
  private calculateTotal(): void {
    this.total = this.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }

  setCustomerName(name: string): void {
    this.customerName = name;
  }

  getCustomerName(): string {
    return this.customerName;
  }
}
