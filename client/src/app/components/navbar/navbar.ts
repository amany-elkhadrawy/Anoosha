
import { Component, effect, inject, signal, WritableSignal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router'; 
import { AuthService } from '../../services/auth-service';
import { CartService } from '../../services/cart-service';
import { WishlistService } from '../../services/wishlist-service'; 
import { ThemeService } from '../../services/theme-service'; 

@Component({
  imports: [RouterLink,RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  authService = inject(AuthService)
  cartService = inject(CartService)
  wishlistService = inject(WishlistService) 
  router = inject(Router)
  themeService = inject(ThemeService) 


  cartPulse = signal(false)
  wishlistPulse = signal(false)

  constructor() {
    let cart = this.cartService.count()
    let wishlist = this.wishlistService.count()
    effect(() => {
      const nextCart = this.cartService.count()
      const nextWishlist = this.wishlistService.count()
      if (nextCart !== cart) {
        cart = nextCart
        this.pop(this.cartPulse)
      }
      if (nextWishlist !== wishlist) {
        wishlist = nextWishlist
        this.pop(this.wishlistPulse)
      }
    })
  }

  private pop (target : WritableSignal<boolean>) {
    target.set(false)
    
    setTimeout(() => target.set(true), 0)
    setTimeout(() => target.set(false), 300)
  }

  login () {
    this.router.navigateByUrl("/auth/login")
  }
  logout () { 
    this.authService.logout() 
    this.router.navigateByUrl("/auth/login") 
  }
}
