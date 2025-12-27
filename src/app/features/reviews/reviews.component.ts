import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
    selector: 'app-reviews',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="avis" class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-anthracite mb-4">Ils ont adoré</h2>
          <div class="flex justify-center items-center gap-2">
             <span class="text-yellow-400 text-2xl">★★★★★</span>
             <span class="font-bold text-gray-600">4.8/5 sur Google</span>
          </div>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
            <div *ngFor="let review of data.reviews()" class="bg-gray-50 rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative">
                <!-- Quotation mark decoration -->
                <div class="absolute top-4 right-6 text-6xl text-tomato opacity-10 font-serif">"</div>

                <div class="flex items-center gap-1 mb-4 text-yellow-400">
                    <span *ngFor="let star of [1,2,3,4,5]">★</span>
                </div>

                <p class="text-gray-700 italic mb-6 relative z-10 leading-relaxed">
                    {{ review.text }}
                </p>

                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-tomato text-white flex items-center justify-center font-bold text-sm">
                        {{ review.author.charAt(0) }}
                    </div>
                    <div>
                        <p class="font-bold text-anthracite text-sm">{{ review.author }}</p>
                        <p class="text-xs text-gray-500">Source : {{ review.source }}</p>
                    </div>
                </div>
            </div>
        </div>
        

      </div>
    </section>
  `
})
export class ReviewsComponent {
    data = inject(DataService);
}
