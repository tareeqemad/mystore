import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';
import { ProductsService } from '../../services/products.service';
import { CartService } from '../../services/cart.service';
import { ProductItemComponent } from '../product-item/product-item.component';

// Main product list component
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductItemComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private productsService: ProductsService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  // Load products on init
  ngOnInit(): void {
    this.productsService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = 'Failed to load products.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  // TrackBy for ngFor performance
  trackByProductId(index: number, product: Product): number {
    return product.id;
  }

  // Handle add to cart event
  onAddToCart(product: Product, quantity: number) {
    this.cartService.addToCart(product, quantity);
    alert(`${product.name} added to cart (x${quantity})`);
  }
}
