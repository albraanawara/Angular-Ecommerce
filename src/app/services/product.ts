import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }

  products: Product[] = [
    {
      id: 1,
      name: "Laptop",
      price: 1200,
      description: "High performance laptop",
      image: 'data:image/jpeg;base64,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',
      category: "Electronics",
      quantity: 10
    },
    {
      id: 2,
      name: "Phone",
      price: 800,
      description: "Latest smartphone",
      image:'https://cdn.mafrservices.com/pim-content/EGY/media/product/663905/1759914005/663905_main.jpg?im=Resize=400',
      category: "Electronics",
      quantity: 20
    },
    {
      id: 3,
      name: "Headphones",
      price: 150,
      description: "Wireless headphones",
      image: "https://m.media-amazon.com/images/I/61KLa87dIZL.jpg",
      category: "Accessories",
      quantity: 15
    },
    { id :4,
      name: 'Watch',
      price: 99,
      image: 'https://shop.rmg.co.uk/cdn/shop/files/350-watch-tan-strap.jpg?v=1752148537&width=480',
      description: "watch for everyone",
      category: "Accessories",
      quantity: 10
    },
    { id: 5,
      name: 'Smart Watch',
      price: 200,
      image: 'assets/images/hello-9-ultra-2.webp',
      description: "smart watch for everyone",
      category: "Accessories",
      quantity: 5 },
    { id: 6,
      name: 'Classic Watch',
      price: 900,
      image: 'assets/images/mens-watch-classic-quartz-blue-dial.jpg',
      description: "classic watch for everyone",
      category: "Accessories",
      quantity: 7},
    { id: 7,
      name: 'Sport Watch',
      price: 90,
      image: 'assets/images/image3.webp',
     description: "sport watch for everyone",
      category: "Accessories",
      quantity: 6 }
];
  ;

  getProducts(): Product[] {
    return this.products;
  }
}
