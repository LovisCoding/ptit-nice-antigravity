import { Component, inject, computed, signal, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
    <section id="menu" class="py-16 bg-flour">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-anthracite mb-4">Notre Carte</h2>
          <p class="text-gray-600">Découvrez nos pizzas artisanales cuisinées avec amour.</p>
        
          <!-- Filters - Only show if NOT in preview -->
          <div *ngIf="!isPreview" class="flex justify-center gap-4 mt-8">
            <button (click)="filter.set('all')" 
                [class]="filter() === 'all' ? 'bg-tomato text-white' : 'bg-white text-gray-600 hover:bg-gray-100'"
                class="px-5 py-2 rounded-full shadow-sm transition-colors font-semibold">
                Tout
            </button>
            <button (click)="filter.set('popular')" 
                [class]="filter() === 'popular' ? 'bg-basil text-white' : 'bg-white text-gray-600 hover:bg-gray-100'"
                class="px-5 py-2 rounded-full shadow-sm transition-colors font-semibold">
                Les Favoris
            </button>
          </div>
        </div>

        <!-- Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div *ngFor="let item of filteredItems()" class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-100 relative group">
                <!-- Badge for popular -->
                <div *ngIf="item.popular" class="absolute top-4 right-4 z-10 bg-basil text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    BEST-SELLER
                </div>

                <!-- Image -->
                <div class="h-48 overflow-hidden relative">
                    <img [src]="item.image" [alt]="item.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                </div>

                <div class="p-6">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-xl font-bold text-anthracite group-hover:text-tomato transition-colors">{{ item.name }}</h3>
                        <span class="text-tomato font-bold text-lg">{{ item.price | number:'1.2-2' }}€</span>
                    </div>
                
                    <p class="text-gray-600 mb-4 h-12">{{ item.ingredients }}</p>
                
                    <div class="flex justify-between items-center mt-4 border-t pt-4 border-gray-100">
                        <span class="text-xs text-gray-400 font-medium bg-gray-100 px-2 py-1 rounded">Base {{ item.category }}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- See all button - Only show if IN preview -->
        <div *ngIf="isPreview" class="text-center mt-12">
            <a routerLink="/menu" class="inline-block bg-tomato text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-red-600 transition-colors">
                Voir toute la carte
            </a>
        </div>
      </div>
    </section>
  `
})
export class MenuComponent {
    data = inject(DataService);

    @Input() isPreview = false;

    // Signal for filter state
    filter = signal<'all' | 'popular'>('all');

    // Computed signal for filtered items
    filteredItems = computed(() => {
        const allItems = this.data.menu();

        if (this.isPreview) {
            // In preview, show top 3 popular items, or just first 3
            return allItems.filter(item => item.popular).slice(0, 3);
        }

        const currentFilter = this.filter();
        if (currentFilter === 'popular') {
            return allItems.filter(item => item.popular);
        }
        return allItems;
    });
}
