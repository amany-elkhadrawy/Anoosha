import { Service } from '@angular/core';

@Service()
export class StaticProducts {
  private products = ["product-1", "product-2"]
  getAll() {
    return this.products
  }
  addProduct() {
    this.products.push(`product ${this.products.length + 1}`)
  }
}
