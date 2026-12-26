
import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../../../services/product-service';
import { FormsModule } from '@angular/forms';
import { productCategories } from '../../../models/categories';  

@Component({
  imports: [FormsModule],
  selector: 'app-filter',
  styleUrl: './filter.css',
  templateUrl: './filter.html',
})
export class Filter {
  productService = inject(ProductService)
  term = signal("")
  categories = productCategories 

  onSearch () {
    this.productService.search.set(this.term())
    this.productService.page.set(1)
  }

  
  clearAll () {
    this.term.set("")
    this.productService.search.set("")
    this.productService.category.set("")
    this.productService.page.set(1)
  }
}
