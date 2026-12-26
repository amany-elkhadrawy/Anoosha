import { Component, inject } from '@angular/core'
import { RouterLink } from '@angular/router'
import { Card } from '../../../components/card/card'
import { CartService } from '../../../services/cart-service'
import { WishlistService } from '../../../services/wishlist-service'
import { Reveal } from '../../../directives/reveal' 

@Component({
  imports: [Card, RouterLink, Reveal],
  selector: 'app-wishlist',
  styleUrl: './wishlist.css',
  templateUrl: './wishlist.html',
})
export class Wishlist {
  wishlistService = inject(WishlistService)
  cartService = inject(CartService)
}
