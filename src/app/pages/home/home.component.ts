import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../features/hero/hero.component';
import { MenuComponent } from '../../features/menu/menu.component';
import { ReviewsComponent } from '../../features/reviews/reviews.component';
import { ContactComponent } from '../../features/contact/contact.component';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, HeroComponent, MenuComponent, ReviewsComponent, ContactComponent],
    template: `
    <app-hero></app-hero>
    <app-menu [isPreview]="true"></app-menu>
    <app-reviews></app-reviews>
    <app-contact></app-contact>
  `
})
export class HomeComponent { }
