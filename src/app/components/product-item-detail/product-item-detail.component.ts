import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../services/products.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product';
import { Subscription } from 'rxjs';

// Product detail page component
@Component({
  selector: 'app-product-item-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-item-detail.component.html',
  styleUrls: ['./product-item-detail.component.css']
})
export class ProductItemDetailComponent implements OnInit, OnDestroy {
  product?: Product;
  quantity = 1;
  loading = true;
  error: string | null = null;
  private subscriptions: Subscription[] = [];

  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsService,
    private cartService: CartService
  ) {}

  // Load product by route ID
  ngOnInit(): void {
    this.loading = true;
    this.error = null;
    this.product = undefined;
    
    const paramSub = this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      
      if (isNaN(id)) {
        this.error = 'Invalid product ID';
        this.loading = false;
        return;
      }
      
      const productSub = this.productsService.getProduct(id).subscribe({
        next: (p) => {
          this.product = p;
          this.loading = false;
          if (!p) {
            this.error = 'Product not found';
          }
        },
        error: (err) => {
          this.error = 'Failed to load product';
          this.loading = false;
        }
      });
      
      this.subscriptions.push(productSub);
    });
    
    this.subscriptions.push(paramSub);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  // Add product to cart
  addToCart() {
    if (!this.product) return;
    const qty = Number(this.quantity);
    if (qty < 1) {
      this.quantity = 1;
      this.cartService.addToCart(this.product, 1);
      alert(`${this.product.name} added to cart (x1)`);
    } else {
      this.cartService.addToCart(this.product, qty);
      alert(`${this.product.name} added to cart (x${qty})`);
    }
  }
}
