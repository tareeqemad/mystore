import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.css']
})
export class ConfirmationComponent {
  name = '';
  total = 0;

  constructor(private cartService: CartService, private router: Router) {
    this.name = this.cartService.getCustomerName();
    const nav = this.router.getCurrentNavigation();
    this.total = nav?.extras?.state?.['total'] ?? 0;
  }
}
