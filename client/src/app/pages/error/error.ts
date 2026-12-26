import { Component, computed, inject, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment.development';

interface IFeaturedProduct {
  name: string
  image?: { url?: string }
}

/* A dark piece so the thumbnail reads against the pale card. */
const FEATURED_ID = '6b240f9710aeb528e7c72692'

@Component({
  imports: [RouterLink],
  selector: 'app-error',
  styleUrl: './error.css',
  templateUrl: './error.html',
})
export class Error {
  private router = inject(Router)
  products = httpResource<{ data: IFeaturedProduct }>(() => `${environment.apiLink}/products/${FEATURED_ID}`)
  imageFailed = signal(false)

  featured = computed(() => this.products.value()?.data)
  featuredName = computed(() => this.featured()?.name ?? 'The current drop')
  featuredImage = computed(() => this.imageFailed() ? '' : (this.featured()?.image?.url ?? ''))

  backToHome () {
    this.router.navigateByUrl("/home")
  }
}
