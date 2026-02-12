import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Hero -->
    <section class="hero">
      <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Fashion Banner" class="hero-bg">
      <div class="hero-content">
        <span class="badge">New Collection 2026</span>
        <h1 class="hero-title">Redefine Your Style</h1>
        <p class="hero-subtitle">Premium quality, sustainable fashion for the modern era.</p>
        <div class="flex gap-4">
          <a routerLink="/products" class="btn" style="background: white; color: var(--primary-color);">Shop Now</a>
          <a routerLink="/about" class="btn" style="border: 2px solid white; color: white;">Learn More</a>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="mb-8">
      <h2 class="text-center mb-8" style="font-size: 2rem;">Shop by Category</h2>
      <div class="grid grid-cols-3">
        <div *ngFor="let cat of categories" class="category-card">
          <img [src]="cat.image" [alt]="cat.name" class="category-img">
          <div class="category-overlay">
            <h3 class="category-title">{{cat.name}}</h3>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section>
      <div class="flex justify-between items-center mb-8">
         <h2 style="font-size: 2rem;">Trending Now</h2>
         <a routerLink="/products" style="color: var(--primary-color);">View all &rarr;</a>
      </div>
      
      <div class="grid grid-cols-4">
        <div *ngFor="let product of featuredProducts" class="product-card">
            <div style="position: relative;">
                <img [src]="product.image" [alt]="product.name" class="product-image">
                <span *ngIf="product.new" class="badge" style="position: absolute; top: 1rem; left: 1rem; background: var(--primary-color); color: white;">NEW</span>
            </div>
            <div class="product-details">
                <p style="color: var(--text-secondary); font-size: 0.9rem;">{{product.category}}</p>
                <h3 style="font-weight: 700; margin-bottom: 0.5rem;">{{product.name}}</h3>
                <div class="flex justify-between items-center">
                    <span class="product-price">\${{product.price}}</span>
                    <button class="icon-btn" style="background: var(--bg-color);">Add</button>
                </div>
            </div>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {
  categories = [
    { name: 'Women', image: 'https://images.unsplash.com/photo-1617922001439-4a2e6562f328?auto=format&fit=crop&q=80&w=600' },
    { name: 'Men', image: 'https://images.unsplash.com/photo-1488161628813-99425205f28d?auto=format&fit=crop&q=80&w=600' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=600' }
  ];

  featuredProducts = [
    { id: 1, name: 'Leather Jacket', category: 'Men', price: 199.99, image: 'https://images.unsplash.com/photo-1551028919-ac7eed8e3289?auto=format&fit=crop&q=80&w=600', new: true },
    { id: 2, name: 'Summer Dress', category: 'Women', price: 59.99, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=600', new: false },
    { id: 3, name: 'Chronograph', category: 'Accessories', price: 299.50, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600', new: false },
    { id: 4, name: 'Sneakers', category: 'Footwear', price: 89.00, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600', new: true },
  ];
}
