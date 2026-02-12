import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="about-page">
      <!-- Hero Section -->
      <section class="about-hero text-center mb-8" style="background: linear-gradient(135deg, var(--primary-color), var(--primary-light)); color: white; padding: 4rem 2rem; border-radius: 1.5rem; margin-bottom: 3rem;">
        <h1 style="font-size: 3rem; margin-bottom: 1rem;">About WearView</h1>
        <p style="font-size: 1.25rem; max-width: 700px; margin: 0 auto; opacity: 0.95;">
          Redefining fashion with premium quality, sustainable practices, and timeless style since 2020.
        </p>
      </section>

      <!-- Our Story -->
      <section class="mb-8" style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center;">
        <div>
          <h2 style="font-size: 2rem; margin-bottom: 1rem;">Our Story</h2>
          <p style="color: var(--text-secondary); line-height: 1.8; margin-bottom: 1rem;">
            WearView was founded with a simple mission: to make premium fashion accessible to everyone. 
            We believe that style shouldn't come at the cost of quality or sustainability.
          </p>
          <p style="color: var(--text-secondary); line-height: 1.8; margin-bottom: 1rem;">
            What started as a small boutique has grown into a global brand, serving customers in over 50 countries. 
            Our commitment to excellence and customer satisfaction remains unchanged.
          </p>
          <p style="color: var(--text-secondary); line-height: 1.8;">
            Every piece in our collection is carefully curated to ensure it meets our high standards for quality, 
            design, and sustainability. We partner with ethical manufacturers and use eco-friendly materials wherever possible.
          </p>
        </div>
        <div>
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800" 
               alt="Our Store" 
               style="width: 100%; height: 400px; object-fit: cover; border-radius: 1rem; box-shadow: var(--shadow-lg);">
        </div>
      </section>

      <!-- Our Values -->
      <section class="mb-8">
        <h2 class="text-center mb-8" style="font-size: 2rem;">Our Values</h2>
        <div class="grid grid-cols-3" style="gap: 2rem;">
          <div class="card text-center" style="padding: 2rem;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">🌱</div>
            <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem;">Sustainability</h3>
            <p style="color: var(--text-secondary); line-height: 1.6;">
              We're committed to reducing our environmental impact through sustainable materials and ethical manufacturing.
            </p>
          </div>

          <div class="card text-center" style="padding: 2rem;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">✨</div>
            <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem;">Quality</h3>
            <p style="color: var(--text-secondary); line-height: 1.6;">
              Every product is crafted with attention to detail and built to last, ensuring you get the best value.
            </p>
          </div>

          <div class="card text-center" style="padding: 2rem;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">💎</div>
            <h3 style="font-size: 1.25rem; margin-bottom: 0.75rem;">Innovation</h3>
            <p style="color: var(--text-secondary); line-height: 1.6;">
              We stay ahead of trends while maintaining timeless appeal, blending classic style with modern design.
            </p>
          </div>
        </div>
      </section>

      <!-- Statistics -->
      <section class="mb-8" style="background: var(--surface-color); padding: 3rem; border-radius: 1.5rem; border: 1px solid var(--border-color);">
        <div class="grid grid-cols-4" style="gap: 2rem; text-align: center;">
          <div>
            <div style="font-size: 2.5rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.5rem;">50+</div>
            <p style="color: var(--text-secondary); font-weight: 500;">Countries Served</p>
          </div>
          <div>
            <div style="font-size: 2.5rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.5rem;">100K+</div>
            <p style="color: var(--text-secondary); font-weight: 500;">Happy Customers</p>
          </div>
          <div>
            <div style="font-size: 2.5rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.5rem;">500+</div>
            <p style="color: var(--text-secondary); font-weight: 500;">Products</p>
          </div>
          <div>
            <div style="font-size: 2.5rem; font-weight: 700; color: var(--primary-color); margin-bottom: 0.5rem;">4.9★</div>
            <p style="color: var(--text-secondary); font-weight: 500;">Average Rating</p>
          </div>
        </div>
      </section>

      <!-- Team Section -->
      <section class="mb-8">
        <h2 class="text-center mb-8" style="font-size: 2rem;">Meet Our Team</h2>
        <div class="grid grid-cols-4" style="gap: 2rem;">
          <div *ngFor="let member of team" class="text-center">
            <img [src]="member.image" [alt]="member.name" style="width: 100%; height: 250px; object-fit: cover; border-radius: 1rem; margin-bottom: 1rem;">
            <h3 style="font-weight: 700; margin-bottom: 0.25rem;">{{member.name}}</h3>
            <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 0.5rem;">{{member.role}}</p>
            <p style="color: var(--text-secondary); font-size: 0.875rem; line-height: 1.5;">{{member.bio}}</p>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="text-center" style="background: linear-gradient(135deg, var(--secondary-color), #00d4aa); color: white; padding: 3rem; border-radius: 1.5rem;">
        <h2 style="font-size: 2rem; margin-bottom: 1rem;">Ready to Elevate Your Style?</h2>
        <p style="font-size: 1.125rem; margin-bottom: 2rem; opacity: 0.95;">
          Explore our latest collection and discover pieces that define you.
        </p>
        <a routerLink="/products" class="btn" style="background: white; color: var(--secondary-color); padding: 0.875rem 2rem; font-size: 1rem;">
          Shop Now
        </a>
      </section>
    </div>
  `,
    styles: [`
    .about-page {
      padding-bottom: 3rem;
    }

    @media (max-width: 768px) {
      section[style*="grid-template-columns: 1fr 1fr"] {
        grid-template-columns: 1fr !important;
      }
      
      .grid-cols-3, .grid-cols-4 {
        grid-template-columns: 1fr !important;
      }
    }
  `]
})
export class AboutComponent {
    team = [
        {
            name: 'Sarah Johnson',
            role: 'Founder & CEO',
            bio: 'Visionary leader with 15 years in fashion industry',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
        },
        {
            name: 'Michael Chen',
            role: 'Creative Director',
            bio: 'Award-winning designer passionate about sustainable fashion',
            image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
        },
        {
            name: 'Emily Rodriguez',
            role: 'Head of Operations',
            bio: 'Ensuring seamless delivery and customer satisfaction',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
        },
        {
            name: 'David Kim',
            role: 'Sustainability Officer',
            bio: 'Leading our eco-friendly initiatives and partnerships',
            image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400'
        }
    ];
}
