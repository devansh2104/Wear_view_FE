import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    categoryId: number;
    category: string;
    stock: number;
    imageUrl: string;
    rating: number;
    isNew?: boolean;
}

@Component({
    selector: 'app-products',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    template: `
    <div class="products-page">
      <!-- Page Header -->
      <div class="page-header text-center mb-8">
        <h1 style="font-size: 2.5rem; margin-bottom: 1rem;">Our Collection</h1>
        <p style="color: var(--text-secondary); max-width: 600px; margin: 0 auto;">
          Discover our curated selection of premium fashion items. Quality meets style in every piece.
        </p>
      </div>

      <!-- Filters & Search -->
      <div class="filters-section mb-8" style="background: var(--surface-color); padding: 1.5rem; border-radius: 1rem; border: 1px solid var(--border-color);">
        <div class="flex flex-col md-flex gap-4 justify-between items-center">
          <!-- Search -->
          <div class="form-group" style="margin: 0; flex: 1; max-width: 400px;">
            <input 
              type="text" 
              [(ngModel)]="searchQuery"
              (ngModelChange)="filterProducts()"
              class="form-input" 
              placeholder="Search products...">
          </div>

          <!-- Category Filter -->
          <div class="flex gap-4 items-center">
            <select [(ngModel)]="selectedCategory" (ngModelChange)="filterProducts()" class="form-input" style="width: auto; min-width: 150px;">
              <option value="">All Categories</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Accessories">Accessories</option>
              <option value="Footwear">Footwear</option>
            </select>

            <!-- Sort -->
            <select [(ngModel)]="sortBy" (ngModelChange)="filterProducts()" class="form-input" style="width: auto; min-width: 150px;">
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Products Grid -->
      <div class="grid grid-cols-4" style="gap: 1.5rem;">
        <div *ngFor="let product of filteredProducts" class="product-card">
          <div style="position: relative;">
            <img [src]="product.imageUrl" [alt]="product.name" class="product-image">
            <span *ngIf="product.isNew" class="badge" style="position: absolute; top: 1rem; left: 1rem; background: var(--primary-color); color: white;">NEW</span>
            <span *ngIf="product.stock < 10" class="badge" style="position: absolute; top: 1rem; right: 1rem; background: #dc2626; color: white;">Low Stock</span>
          </div>
          
          <div class="product-details">
            <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 0.25rem;">{{product.category}}</p>
            <h3 style="font-weight: 700; margin-bottom: 0.5rem; font-size: 1.1rem;">{{product.name}}</h3>
            <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 0.75rem; line-height: 1.4;">{{product.description}}</p>
            
            <!-- Rating -->
            <div class="flex items-center gap-2 mb-4">
              <div class="flex gap-1">
                <span *ngFor="let star of [1,2,3,4,5]" style="color: #fbbf24; font-size: 0.875rem;">
                  {{ star <= product.rating ? '★' : '☆' }}
                </span>
              </div>
              <span style="color: var(--text-secondary); font-size: 0.875rem;">({{product.rating}})</span>
            </div>

            <div class="flex justify-between items-center">
              <span class="product-price">\${{product.price.toFixed(2)}}</span>
              <button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="filteredProducts.length === 0" class="text-center" style="padding: 4rem 0;">
        <p style="font-size: 1.25rem; color: var(--text-secondary);">No products found matching your criteria.</p>
      </div>
    </div>
  `,
    styles: [`
    .products-page {
      padding-bottom: 3rem;
    }

    .page-header {
      padding: 2rem 0;
    }

    @media (max-width: 768px) {
      .grid-cols-4 {
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      }
    }
  `]
})
export class ProductsComponent implements OnInit {
    searchQuery = '';
    selectedCategory = '';
    sortBy = 'name';

    allProducts: Product[] = [
        {
            id: 1,
            name: 'Premium Leather Jacket',
            description: 'Genuine leather jacket with modern fit and premium finish',
            price: 299.99,
            categoryId: 1,
            category: 'Men',
            stock: 15,
            imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=600',
            rating: 5,
            isNew: true
        },
        {
            id: 2,
            name: 'Classic Denim Jacket',
            description: 'Timeless denim jacket perfect for casual wear',
            price: 89.99,
            categoryId: 1,
            category: 'Men',
            stock: 25,
            imageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=600',
            rating: 4
        },
        {
            id: 3,
            name: 'Floral Summer Dress',
            description: 'Light and breezy dress perfect for summer days',
            price: 79.99,
            categoryId: 2,
            category: 'Women',
            stock: 30,
            imageUrl: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=600',
            rating: 5,
            isNew: true
        },
        {
            id: 4,
            name: 'Elegant Evening Gown',
            description: 'Sophisticated gown for special occasions',
            price: 249.99,
            categoryId: 2,
            category: 'Women',
            stock: 8,
            imageUrl: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=600',
            rating: 5
        },
        {
            id: 5,
            name: 'Casual Maxi Dress',
            description: 'Comfortable maxi dress for everyday elegance',
            price: 69.99,
            categoryId: 2,
            category: 'Women',
            stock: 20,
            imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600',
            rating: 4
        },
        {
            id: 6,
            name: 'Luxury Chronograph Watch',
            description: 'Swiss-made chronograph with leather strap',
            price: 599.99,
            categoryId: 3,
            category: 'Accessories',
            stock: 5,
            imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600',
            rating: 5,
            isNew: true
        },
        {
            id: 7,
            name: 'Designer Sunglasses',
            description: 'UV protection with premium polarized lenses',
            price: 159.99,
            categoryId: 3,
            category: 'Accessories',
            stock: 18,
            imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=600',
            rating: 4
        },
        {
            id: 8,
            name: 'Leather Crossbody Bag',
            description: 'Compact and stylish crossbody for daily use',
            price: 129.99,
            categoryId: 3,
            category: 'Accessories',
            stock: 12,
            imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600',
            rating: 5
        },
        {
            id: 9,
            name: 'Running Sneakers Pro',
            description: 'High-performance running shoes with cushioned sole',
            price: 139.99,
            categoryId: 4,
            category: 'Footwear',
            stock: 22,
            imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
            rating: 5,
            isNew: true
        },
        {
            id: 10,
            name: 'Classic White Sneakers',
            description: 'Minimalist design, maximum comfort',
            price: 89.99,
            categoryId: 4,
            category: 'Footwear',
            stock: 35,
            imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600',
            rating: 4
        },
        {
            id: 11,
            name: 'Formal Oxford Shoes',
            description: 'Premium leather oxfords for formal occasions',
            price: 179.99,
            categoryId: 4,
            category: 'Footwear',
            stock: 14,
            imageUrl: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=600',
            rating: 5
        },
        {
            id: 12,
            name: 'Casual Polo Shirt',
            description: 'Breathable cotton polo in multiple colors',
            price: 49.99,
            categoryId: 1,
            category: 'Men',
            stock: 40,
            imageUrl: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&q=80&w=600',
            rating: 4
        }
    ];

    filteredProducts: Product[] = [];

    ngOnInit() {
        this.filteredProducts = [...this.allProducts];
    }

    filterProducts() {
        let result = [...this.allProducts];

        // Filter by search query
        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );
        }

        // Filter by category
        if (this.selectedCategory) {
            result = result.filter(p => p.category === this.selectedCategory);
        }

        // Sort
        switch (this.sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'name':
            default:
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        this.filteredProducts = result;
    }
}
