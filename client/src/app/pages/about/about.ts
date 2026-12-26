import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router'; 
import { StaticProducts } from './../../services/static-products';
import { Reveal } from '../../directives/reveal'; 

@Component({
  imports: [RouterLink, Reveal],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
  providers: [StaticProducts]
})
export class About {
  
  productsService = inject(StaticProducts)

  add () { 
    this.productsService.addProduct()
    console.log("product added"); 
  } 


  readonly photos = [
    'assets/about/about-rail.jpg',
    'assets/about/about-stack.jpg'
  ]
}
