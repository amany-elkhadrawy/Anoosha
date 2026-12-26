import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common'; 
import { httpResource } from '@angular/common/http'; 
import { Router, RouterLink } from '@angular/router';
import { StaticProducts } from '../../services/static-products';
import { ProductService } from '../../services/product-service';
import { CartService } from '../../services/cart-service'; 
import { OrderService } from '../../services/order-service'; 
import { ApiResponseProducts, productModel } from '../../models/api-response';
import { Card } from '../../components/card/card';
import { Reveal } from '../../directives/reveal'; 
import { productCategories } from '../../models/categories'; 


type datedProduct = productModel & { createdAt? : Date | string }

@Component({
  imports: [RouterLink, Card, CurrencyPipe, Reveal],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  
  productsService = inject(StaticProducts)
  products: any = []

  private productService = inject(ProductService)
  private router = inject(Router)
  cartService = inject(CartService) 
  private orderService = inject(OrderService) 

  
  
  
  readonly categoryResources = productCategories.map(item => ({
    item,
    resource: httpResource<ApiResponseProducts>(() => ({
      url: this.productService.apiLink,
      params: { category: item.value, limit: 4, page: 1, sort: '' }
    }))
  }))

  loading = computed(() => this.categoryResources.some(entry => entry.resource.isLoading()))

  
  
  categoryCards = computed(() => this.categoryResources.map(({ item, resource }) => {
    const response = resource.value()
    const items = response?.data ?? []
    const withImage = items.find(product => product.image?.url)
    return {
      name: item.value,
      label: item.label,
      image: withImage?.image?.url ?? '',
      count: typeof response?.productsCount === 'number' ? response.productsCount : null,
      ready: !resource.isLoading() && !!response
    }
  }).filter(card => !card.ready || card.count === null || card.count > 0))

  
  
  private pool = computed<datedProduct[]>(() => {
    const byCategory = new Map<string, datedProduct[]>()
    for (const { item, resource } of this.categoryResources) {
      const items = (resource.value()?.data ?? []).filter(product => product.image?.url)
      byCategory.set(item.value, items as datedProduct[])
    }
    const preferred = ['clothes', 'accessories']
    const first = preferred.flatMap(name => byCategory.get(name) ?? [])
    const rest = productCategories
      .map(item => item.value)
      .filter(name => !preferred.includes(name))
      .flatMap(name => byCategory.get(name) ?? [])
    return [...first, ...rest]
  })

  
  private newestCatalogue = httpResource<ApiResponseProducts>(() => ({
    url: this.productService.apiLink,
    params: { sort: '-createdAt', limit: 12, page: 1 }
  }))

  private byNewest = computed<datedProduct[]>(() => {
    const seen = new Set<string>()
    const all : datedProduct[] = []
    for (const product of [...(this.newestCatalogue.value()?.data ?? []) as datedProduct[], ...this.pool()]) {
      if (seen.has(product._id)) continue
      seen.add(product._id)
      all.push(product)
    }
    return all.sort((a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime())
  })

  
  hero = computed(() => this.ranked()[0] ?? this.byNewest()[0])

  floatCards = computed<datedProduct[]>(() => {
    const used = new Set<string>([this.hero()?._id ?? ''])
    const picks : datedProduct[] = []
    for (const product of [...this.ranked().slice(1), ...this.byNewest()]) {
      if (picks.length >= 2) break
      if (used.has(product._id)) continue
      used.add(product._id)
      picks.push(product)
    }
    return picks
  })

  newest = computed<datedProduct[]>(() => {
    const used = new Set<string>([this.hero()?._id ?? '', ...this.floatCards().map(product => product._id)])
    const candidates = this.pool().filter(product => !used.has(product._id))
    const stamp = (product : datedProduct) => new Date(product.createdAt ?? 0).getTime()
    const byCategory = new Map<string, datedProduct[]>()
    for (const product of candidates) {
      const list = byCategory.get(product.category) ?? []
      list.push(product)
      byCategory.set(product.category, list)
    }
    const groups = [...byCategory.values()].map(list => list.sort((a, b) => stamp(b) - stamp(a)))
    groups.sort((a, b) => stamp(b[0]) - stamp(a[0]))
    const picks : datedProduct[] = []
    for (const group of groups) {
      if (picks.length < 4 && group[0]) picks.push(group[0])
    }
    for (const product of candidates) {
      if (picks.length >= 4) break
      if (!picks.includes(product)) picks.push(product)
    }
    return picks.slice(0, 4)
  })

  
  private soldUnits = computed(() => {
    const counts = new Map<string, number>()
    for (const order of this.orderService.orders.value()?.data ?? []) {
      if (order.status === 'cancelled') continue
      for (const item of order.items ?? []) {
        const id = this.itemProductId(item)
        const quantity = Number(item.quantity) || 0
        if (!id || quantity <= 0) continue
        counts.set(id, (counts.get(id) ?? 0) + quantity)
      }
    }
    return counts
  })

  
  bestSellerIds = computed(() => [...this.soldUnits().entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([id]) => id))

  private catalogue = httpResource<ApiResponseProducts>(() => this.bestSellerIds().length ? ({
    url: this.productService.apiLink,
    params: { limit: 50, page: 1, sort: '' }
  }) : undefined)

 
  private ranked = computed<datedProduct[]>(() => {
    const byId = new Map<string, datedProduct>()
    
    for (const product of this.pool()) byId.set(product._id, product)
    for (const product of [...(this.catalogue.value()?.data ?? []), ...(this.newestCatalogue.value()?.data ?? [])]) {
      if (!byId.has(product._id)) byId.set(product._id, product as datedProduct)
    }
    
    
    
    const picks : datedProduct[] = []
    for (const id of this.bestSellerIds()) {
      const live = byId.get(id)
      if (live) picks.push(live)
    }
    return picks
  })

  
  
  bestSellers = computed<datedProduct[]>(() => {
    const used = new Set<string>([this.hero()?._id ?? '', ...this.floatCards().map(product => product._id)])
    return this.ranked().filter(product => !used.has(product._id)).slice(0, 4)
  })

  showBestSellers = computed(() => this.bestSellers().length >= 2)

  
  
  photo (product : datedProduct | undefined) {
    return product?.image?.url || product?.images?.[0]?.url || ''
  }

  
  private itemProductId (item : { product : unknown }) {
    if (typeof item.product === 'string') return item.product
    const populated = item.product as { _id? : string } | null
    return populated?._id ?? ''
  }

  
  email = signal("")
  emailError = signal("")
  subscribed = signal(false)

  subscribe (event : Event) {
    event.preventDefault()
    const value = this.email().trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      this.emailError.set("That email address does not look right.")
      this.subscribed.set(false)
      return
    }
    this.emailError.set("")
    this.subscribed.set(true)
    this.email.set("")
  }

  
  openCategory (name = "") {
    this.productService.category.set(name)
    this.productService.search.set("")
    this.productService.page.set(1)
    this.router.navigateByUrl("/products")
  }

  ngOnInit () {
    this.products = this.productsService.getAll()
  }
}
