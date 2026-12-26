import { Component, inject, input, OnInit, signal } from '@angular/core'; 
import { CurrencyPipe } from '@angular/common'; 
import { ProductGallery } from '../../../components/products/product-gallery/product-gallery';
import { Router, RouterLink } from '@angular/router'; 
import { ProductService } from '../../../services/product-service'; 
import { CartService } from '../../../services/cart-service';
import { WishlistService } from '../../../services/wishlist-service'; 
import { Reveal } from '../../../directives/reveal'; 

@Component({
  imports: [ProductGallery, CurrencyPipe, RouterLink, Reveal], 
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  productService = inject(ProductService)
  cartService = inject(CartService)
  wishlistService = inject(WishlistService) // Harmony
  router = inject(Router)
  qty = signal(1) 
  ngOnInit(): void {
    this.productService.id.set(this.id())
  }
  id = input<string>()
}
