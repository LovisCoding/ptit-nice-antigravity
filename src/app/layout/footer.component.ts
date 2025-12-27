import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="bg-anthracite text-flour py-12">
      <div class="container mx-auto px-4 grid md:grid-cols-3 gap-8">
        <!-- Brand -->
        <div>
          <h3 class="text-2xl font-bold text-tomato mb-4">{{ data.details().name }}</h3>
          <p class="text-gray-300">
            Un petit bout de presque Italie à Beaumont.
            Cuisine artisanale et produits du terroir.
          </p>
        </div>

        <!-- Hours -->
        <div>
          <h4 class="text-xl font-bold mb-4">Horaires</h4>
          <ul class="text-gray-300 space-y-2">
            <li *ngFor="let line of data.details().hours" [class.text-tomato]="line.includes('Fermé')">{{ line }}</li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="text-xl font-bold mb-4">Contact</h4>
          <p class="text-gray-300 mb-2">{{ data.details().address }}</p>
          <p class="text-gray-300 mb-4">{{ data.details().postalCode }} {{ data.details().city }}</p>
          <a [href]="data.details().phoneLink" class="text-2xl font-bold text-tomato hover:text-white transition-colors">
            {{ data.details().phone }}
          </a>
        </div>
      </div>
      <div class="text-center text-gray-500 mt-12 pt-8 border-t border-gray-700">
        &copy; {{ currentYear }} {{ data.details().name }}. Tous droits réservés.
      </div>
    </footer>
  `
})
export class FooterComponent {
  data = inject(DataService);
  currentYear = new Date().getFullYear();
}
