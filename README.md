# MyStore - E-Commerce Application

## 📋 Project Overview

**MyStore** is a complete e-commerce application built with Angular that allows users to browse products, add them to a shopping cart, and complete the checkout process. The application is designed as a Single Page Application (SPA) that provides a smooth and fast user experience.

### Key Features

- **Product List Page**: Displays all available products with images, prices, and names. Users can select quantities and add products to their cart.
- **Product Details Page**: Shows detailed information about each product (image, name, price, description).
- **Shopping Cart**: Displays all items in the cart, update quantities, remove items, and calculate the total.
- **Checkout Form**: Collects customer information (name, address, credit card number) with form validation.
- **Order Confirmation Page**: Displays a success message after completing the purchase with order details.

## 🛠️ Technologies Used

### Core Technologies

- **Angular 21**: Modern frontend framework
- **TypeScript 5.9**: Programming language used
- **RxJS 7.8**: For reactive programming and Observables
- **SCSS**: For styling

### Libraries and Tools

- **Angular Router**: For navigation between pages
- **Angular Forms**: For form management and validation
- **Angular HTTP Client**: For fetching data from API or JSON files
- **Angular SSR**: For Server-Side Rendering support
- **Express 5.1**: Node.js server for SSR
- **Vitest 4.0**: For testing

### Architecture

- **Standalone Components**: Using standalone components (without NgModules)
- **Dependency Injection**: Dependency injection for services
- **Reactive Programming**: Using RxJS for reactive programming
- **Service-Oriented Architecture**: Separating business logic in Services

## 🚀 Getting Started

### Prerequisites

Before starting, make sure you have installed:

- **Node.js** (version 18 or higher)
- **npm** (usually comes with Node.js)

To check installed versions:

```bash
node --version
npm --version
```

### Installation Steps

#### 1. Install Dependencies

Navigate to the project directory and install all required packages:

```bash
npm install
```

This will install all required libraries including Angular CLI and other packages.

#### 2. Run Development Server

To run the application in development mode:

```bash
npm start
```

Or:

```bash
ng serve
```

After running, open your browser at: `http://localhost:4200/`

> **Note**: The application will automatically reload when you modify any file in the project (Hot Reload).

#### 3. Build for Production

To build the project for production:

```bash
npm run build
```

Or:

```bash
ng build
```

Production files will be created in the `dist/` folder with performance optimizations.

#### 4. Run SSR (Server-Side Rendering)

After building, you can run the SSR version:

```bash
npm run serve:ssr:mystore
```

## 👨‍💻 Developer Guide - How to Continue Development

### Project Structure

```
mystore/
├── src/
│   ├── app/
│   │   ├── components/          # Components
│   │   │   ├── product-list/    # Product list
│   │   │   ├── product-item/    # Single product card
│   │   │   ├── product-item-detail/  # Product details
│   │   │   ├── cart/            # Shopping cart
│   │   │   └── confirmation/    # Order confirmation
│   │   ├── layout/              # Page layout
│   │   │   └── header/          # Header
│   │   ├── services/            # Services
│   │   │   ├── products.service.ts    # Products service
│   │   │   └── cart.service.ts        # Cart service
│   │   ├── models/              # Models/Interfaces
│   │   │   └── product.ts       # Product interface
│   │   ├── app.ts               # Main component
│   │   ├── app.routes.ts        # Route definitions
│   │   └── app.config.ts        # Application configuration
│   ├── assets/                  # Static files
│   │   └── data.json           # Products data
│   ├── main.ts                  # Application entry point
│   └── styles.scss             # Global styles
├── angular.json                 # Angular configuration
├── package.json                # Project dependencies
└── tsconfig.json               # TypeScript configuration
```

### Adding a New Component

To create a new component:

```bash
ng generate component component-name
```

Or in short:

```bash
ng g c component-name
```

To create a component in a specific folder:

```bash
ng g c components/my-new-component
```

### Adding a New Service

To create a new service:

```bash
ng generate service services/my-service
```

Or:

```bash
ng g s services/my-service
```

### Adding a New Route

1. Open `src/app/app.routes.ts`
2. Add the new route:

```typescript
export const routes: Routes = [
  { path: '', component: ProductListComponent },
  { path: 'products/:id', component: ProductItemDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'confirmation', component: ConfirmationComponent },
  { path: 'new-route', component: NewComponent }, // New route
  { path: '**', redirectTo: '' }
];
```

### Working with Services

Services in Angular are used to store business logic and share data between components.

#### Example: Using a service in a component

```typescript
import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-my-component',
  standalone: true,
  // ...
})
export class MyComponent implements OnInit {
  products: Product[] = [];

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void {
    this.productsService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (err) => {
        console.error('Error loading products:', err);
      }
    });
  }
}
```

### Working with Forms

The project uses both Reactive Forms and Template-Driven Forms:

```typescript
import { FormsModule, NgForm } from '@angular/forms';

// In component
onSubmit(form: NgForm) {
  if (form.invalid) return;
  // Process data
}
```

### Adding a New Product

To add a new product, edit `src/assets/data.json`:

```json
{
  "id": 7,
  "name": "New Product",
  "price": 99.99,
  "url": "https://example.com/image.jpg",
  "description": "Product description"
}
```

### Adding CSS/SCSS Styles

- Global styles: `src/styles.scss`
- Component styles: `component-name.component.scss` or `.css`

### Testing

#### Run Tests

```bash
npm test
```

Or:

```bash
ng test
```

#### Run Tests with Coverage

```bash
ng test --code-coverage
```

### Development Tips

1. **Use TypeScript**: Take advantage of the type system to improve code quality
2. **Follow Angular Style Guide**: To maintain code consistency
3. **Use RxJS Correctly**: Learn to use Operators like `map`, `filter`, `catchError`
4. **Separate Concerns**: Put business logic in Services, not in Components
5. **Use Change Detection**: Use `OnPush` strategy to improve performance when needed
6. **Clean Subscriptions**: Use `unsubscribe()` or `takeUntil()` to avoid memory leaks

### Useful Angular CLI Commands

```bash
# Generate component
ng generate component component-name

# Generate service
ng generate service service-name

# Generate interface/model
ng generate interface models/model-name

# Generate guard
ng generate guard guards/auth

# Generate pipe
ng generate pipe pipes/custom-pipe

# Generate directive
ng generate directive directives/custom-directive

# Show help
ng generate --help

# Add library
ng add @angular/material

# Update Angular
ng update
```

### Common Issues and Solutions

#### Error: Module not found
```bash
npm install
```

#### Error: Port already in use
```bash
ng serve --port 4201
```

#### Error: TypeScript errors
```bash
npm run build
# Review errors in Terminal
```

## 📦 Building the Project

### Build for Production

```bash
npm run build
```

Built files will be in `dist/mystore/browser/`

### Build with SSR

```bash
ng build --configuration production
```

Then run:

```bash
npm run serve:ssr:mystore
```

## 🧪 Testing

### Run Unit Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
ng test --watch
```

## 📝 Additional Notes

- **Hot Reload**: The application automatically reloads when you save changes
- **Source Maps**: Enabled in development mode for easier debugging
- **Lazy Loading**: Can add Lazy Loading for routes to improve performance
- **Environment Variables**: Can add environment files for different environments

## 🤝 Contributing

When adding new features:

1. Follow the existing project structure
2. Use TypeScript correctly
3. Add comments for complex code
4. Test changes before committing
5. Follow Angular Style Guide

## 📄 License

This project is intended for educational and development use.

---

**Built with Angular 21 and TypeScript**
