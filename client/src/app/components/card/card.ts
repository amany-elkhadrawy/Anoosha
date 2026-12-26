import { Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe, SlicePipe } from '@angular/common'; 
import { productModel } from '../../models/api-response'; 
import { WishlistService } from '../../services/wishlist-service'; 
@Component({
  imports: [CurrencyPipe, SlicePipe], 
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  product = input<productModel>() 
  wishlistService = inject(WishlistService) 
  
  photo = computed(() => {
    const product = this.product()
    return product?.image?.url || product?.images?.[0]?.url || ''
  })

 
  isNew = computed(() => {
    
    const created = (this.product() as { createdAt? : Date | string } | undefined)?.createdAt
    if (!created) return false
    const weeks = (Date.now() - new Date(created).getTime()) / 604800000
    return weeks >= 0 && weeks < 3
  })
}
