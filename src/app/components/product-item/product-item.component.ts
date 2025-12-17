import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';

// Single product item component
@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.css']
})
export class ProductItemComponent {
  @Input() product!: Product;
  @Output() addToCart = new EventEmitter<number>();

  quantity = 1;

  // Handle add to cart
  onAddToCart() {
    const qty = Number(this.quantity);
    if (qty < 1) {
      this.quantity = 1;
      this.addToCart.emit(1);
    } else {
      this.addToCart.emit(qty);
    }
  }
}
