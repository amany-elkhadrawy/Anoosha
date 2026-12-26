import { Component, inject, OnInit } from '@angular/core'; 
import { ProductService } from '../../../services/product-service'; 
import { Router, RouterLink } from '@angular/router';
import { Card } from '../../../components/card/card';
import { CartService } from '../../../services/cart-service'; 
import { Filter } from '../../../components/products/filter/filter'; 
import { Sort } from '../../../components/products/sort/sort'; 
import { Pagination } from '../../../components/products/pagination/pagination'; 
import { Placeholder } from '../../../components/placeholder/placeholder';
import { Reveal } from '../../../directives/reveal'; 
import { productCategories } from '../../../models/categories'; 
@Component({
  imports: [Card, Filter, Sort, Pagination, Placeholder, RouterLink, Reveal], 
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  
  productsService = inject(ProductService)
  cartService = inject(CartService)
  categories = productCategories 

  
  setCategory (value : string) {
    this.productsService.category.set(value)
    this.productsService.page.set(1)
  }
  router = inject(Router)

}
