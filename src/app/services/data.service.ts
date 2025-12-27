import { Injectable, signal, computed } from '@angular/core';

export interface RestaurantDetails {
    name: string;
    address: string;
    postalCode: string;
    city: string;
    phone: string;
    phoneLink: string;
    hours: string[];
}

export interface MenuItem {
    name: string;
    ingredients: string;
    price: number;
    category: 'Tomate' | 'Crème'; // Assuming bases, but for now simple
    isVegetarian?: boolean;
    popular?: boolean;
    image: string;
}

export interface Review {
    author: string;
    text: string;
    rating: number;
    source: string;
}

@Injectable({
    providedIn: 'root'
})
export class DataService {

    details = signal<RestaurantDetails>({
        name: "Le P'tit Nice",
        address: "2 Rue de la Châtaigneraie",
        postalCode: "63110",
        city: "Beaumont",
        phone: "04 73 26 82 21",
        phoneLink: "tel:0473268221",
        hours: [
            "Mardi : 12h00–13h30 / 18h45–21h30",
            "Mercredi : 11h45–13h30 / 18h45–21h30",
            "Jeudi : 11h45–13h30 / 18h45–21h30",
            "Vendredi : 11h45–13h30 / 18h45–21h30",
            "Samedi : 18h45–21h30",
            "Dimanche : Fermé",
            "Lundi : Fermé"
        ]
    });

    menu = signal<MenuItem[]>([
        {
            name: "Pizza Bougnate",
            ingredients: "Sauce tomate, Saint-Nectaire, Bleu d'Auvergne, chèvre, olives",
            price: 14.90,
            category: 'Tomate',
            popular: true,
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: "Pizza Reine",
            ingredients: "Jambon, champignons, fromage",
            price: 12.90,
            category: 'Tomate',
            image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: "Pizza Merguez",
            ingredients: "Poulet, merguez, poivrons, origan",
            price: 14.90,
            category: 'Tomate',
            image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: "Pizza Végétarienne",
            ingredients: "Sauce tomate, champignons, poivrons, oignons, olives, tomates cerises",
            price: 13.50,
            category: 'Tomate',
            image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: "Pizza 4 Fromages",
            ingredients: "Sauce tomate, mozzarella, chèvre, gorgonzola, parmesan",
            price: 14.50,
            category: 'Tomate',
            popular: true,
            image: 'https://images.unsplash.com/photo-1573821663912-6df460f9c684?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        // Base Crème (Blanche)
        {
            name: "Pizza Chèvre Miel",
            ingredients: "Crème fraîche, mozzarella, chèvre, miel, noix",
            price: 14.90,
            category: 'Crème',
            popular: true,
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: "Pizza Savoyarde",
            ingredients: "Crème fraîche, pommes de terre, reblochon, oignons, lardons",
            price: 15.90,
            category: 'Crème',
            image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: "Pizza Indienne",
            ingredients: "Crème fraîche, poulet, curry, poivrons, oignons",
            price: 14.50,
            category: 'Crème',
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: "Pizza Saumon",
            ingredients: "Crème fraîche, saumon fumé, citron, aneth",
            price: 16.50,
            category: 'Crème',
            image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ]);

    reviews = signal<Review[]>([
        {
            author: "David ****",
            text: "SUPERBE ACCUEIL DE TOUT LE PERSONNEL ET SURTOUT PIZZAS PLUS QUE ☺️ PERSONNELLEMENT JE VOUS RECOMMANDE ❤️❤️❤️❤️",
            rating: 5,
            source: "PagesJaunes"
        },
        {
            author: "Paularecly",
            text: "Accueil chaleureux, les pizzas sont les meilleures de la region! un delice!!!",
            rating: 5,
            source: "PagesJaunes"
        },
        {
            author: "Patrick",
            text: "C'est toujours un plaisir de se retrouver dans un petit bout de presque Italie... Patron et personnels super sympa.",
            rating: 5,
            source: "PagesJaunes"
        }
    ]);

    constructor() { }
}
