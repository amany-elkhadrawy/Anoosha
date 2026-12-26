import { computed, effect, Service, signal } from '@angular/core'
import { productModel } from '../models/api-response'

const WISHLIST_KEY = "wishlist"

@Service()
export class WishlistService {
  items = signal<productModel[]>(this.readWishlist())
  count = computed(() => this.items().length)

  constructor() {
    // every change is written back so the wishlist survives a refresh
    effect(() => localStorage.setItem(WISHLIST_KEY, JSON.stringify(this.items())))
  }

  toggle (product : productModel) {
    if (this.has(product._id)) {
      this.remove(product._id)
      return
    }
    this.items.set([...this.items(), product])
  }

  has (id : string) {
    return this.items().some(item => item._id === id)
  }

  remove (id : string) {
    this.items.set(this.items().filter(item => item._id !== id))
  }

  clear () {
    this.items.set([])
  }

  private readWishlist () {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY) ?? "[]") as productModel[]
    } catch (error) {
      console.error(error)
      return []
    }
  }
}
