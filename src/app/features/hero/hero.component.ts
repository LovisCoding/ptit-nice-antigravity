import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
    <section id="home" class="relative bg-anthracite text-white py-20 lg:py-32">
        <div class="absolute inset-0 overflow-hidden opacity-30">
            <!-- Background Image Placeholder - In real life this would be a real pizza image -->
            <div class="w-full h-full bg-[url('https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80')] bg-cover bg-center"></div>
        </div>
        
        <div class="container mx-auto px-4 relative z-10 text-center">
            <h1 class="text-4xl md:text-6xl font-bold font-script mb-6 text-tomato drop-shadow-lg">
                {{ data.details().name }}
            </h1>
            <p class="text-xl md:text-2xl mb-8 font-light max-w-2xl mx-auto drop-shadow-md">
                Un petit bout de presque Italie à Beaumont.
                <br>
                <span class="text-white font-semibold">Produits frais • Pâte artisanale • Ambiance chaleureuse</span>
            </p>
            <div class="flex flex-col md:flex-row justify-center gap-4">
                <a [href]="data.details().phoneLink" class="bg-tomato hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105">
                    Commander au {{ data.details().phone }}
                </a>
                <a routerLink="/menu" class="bg-white hover:bg-gray-100 text-anthracite font-bold py-3 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 cursor-pointer">
                    Voir la Carte
                </a>
            </div>
        </div>
    </section>
  `,
    styles: [`
    .font-script {
        font-family: 'Brush Script MT', cursive;
    }
  `]
})
export class HeroComponent {
    data = inject(DataService);
}
