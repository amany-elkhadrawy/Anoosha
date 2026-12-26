import { computed, effect, Service, signal } from '@angular/core'
import { productModel } from '../models/api-response'
import { ICartItem } from '../models/icart'

const CART_KEY = "cart"

@Service()
export class CartService {
  items = signal<ICartItem[]>(this.readCart())
  count = computed(() => this.items().reduce((total, item) => total + item.quantity, 0))
  total = computed(() => this.items().reduce((total, item) => total + item.price * item.quantity, 0))

  constructor() {
    effect(() => localStorage.setItem(CART_KEY, JSON.stringify(this.items())))
  }

  add (product : productModel , quantity = 1) {
    const items = this.items()
    const found = items.find(item => item.product === product._id)
    if (found) {
      this.items.set(items.map(item => item.product === product._id ? { ...item, quantity : item.quantity + quantity } : item))
      return
    }
    this.items.set([...items, {
      product : product._id,
      name : product.name,
      price : product.price,
      quantity : quantity,
      image : product.image?.url ?? ""
    }])
  }

  updateQuantity (id : string , quantity : number) {
    this.items.set(this.items().map(item => item.product === id ? { ...item, quantity : Math.max(quantity, 1) } : item))
  }

  remove (id : string) {
    this.items.set(this.items().filter(item => item.product !== id))
  }

  clear () {
    this.items.set([])
  }

  private readCart () {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) ?? "[]") as ICartItem[]
    } catch (error) {
      console.error(error)
      return []
    }
  }
}
