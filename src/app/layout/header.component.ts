import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="bg-white shadow-sm sticky top-0 z-50">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <!-- Logo / Brand -->
        <a routerLink="/" class="text-2xl font-bold font-script text-tomato">
          {{ data.details().name }}
        </a>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex space-x-6 font-medium text-anthracite">
          <a routerLink="/" fragment="home" class="hover:text-tomato transition-colors cursor-pointer">Accueil</a>
          <a routerLink="/menu" routerLinkActive="text-tomato" class="hover:text-tomato transition-colors cursor-pointer">La Carte</a>
          <a routerLink="/" fragment="avis" class="hover:text-tomato transition-colors cursor-pointer">Avis</a>
          <a routerLink="/" fragment="contact" class="hover:text-tomato transition-colors cursor-pointer">Contact</a>
        </nav>

        <!-- CTA Button -->
        <a [href]="data.details().phoneLink" class="hidden md:block bg-tomato text-white px-5 py-2 rounded-full font-bold hover:bg-red-600 transition-colors shadow-lg">
          Commander
        </a>

        <!-- Mobile Menu Button -->
        <button (click)="toggleMobileMenu()" class="md:hidden text-anthracite focus:outline-none">
          <svg *ngIf="!isMobileMenuOpen()" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
          <svg *ngIf="isMobileMenuOpen()" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu Dropdown -->
      <div *ngIf="isMobileMenuOpen()" class="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg">
        <nav class="flex flex-col p-4 space-y-4 font-medium text-anthracite text-center">
          <a routerLink="/" fragment="home" (click)="toggleMobileMenu()" class="hover:text-tomato transition-colors py-2 block">Accueil</a>
          <a routerLink="/menu" (click)="toggleMobileMenu()" class="hover:text-tomato transition-colors py-2 block">La Carte</a>
          <a routerLink="/" fragment="avis" (click)="toggleMobileMenu()" class="hover:text-tomato transition-colors py-2 block">Avis</a>
          <a routerLink="/" fragment="contact" (click)="toggleMobileMenu()" class="hover:text-tomato transition-colors py-2 block">Contact</a>
          <a [href]="data.details().phoneLink" class="bg-tomato text-white px-5 py-3 rounded-full font-bold hover:bg-red-600 transition-colors shadow-lg inline-block w-full">
             Commander
          </a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .font-script {
      font-family: 'Brush Script MT', cursive; // Fallback, better to add a real font later
    }
  `]
})
export class HeaderComponent {
  data = inject(DataService);
  isMobileMenuOpen = signal(false);

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(val => !val);
  }
}
