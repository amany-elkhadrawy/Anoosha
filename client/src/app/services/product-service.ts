import { HttpClient, httpResource } from '@angular/common/http'; 
import { debounced, inject, Service, signal } from '@angular/core';
import { environment } from '../../environments/environment.development'; 
import { ApiResponse, ApiResponseProducts, productModel } from '../models/api-response'; 
import { ProductData } from '../models/iproduct'; 
import { firstValueFrom } from 'rxjs'; 

@Service() 
export class ProductService {
  private http = inject(HttpClient)
  apiLink = `${environment.apiLink}/products`
  id = signal<string | undefined>("")
  category = signal("")
  search = signal("")
  sort = signal("")
  page = signal(1)
  limit = signal(10)
  debounceSearch = debounced(this.search,500)
  
  products = httpResource<ApiResponseProducts>(() => ({
    url : `${this.apiLink}` ,
    params : {
      ...(this.category() && {category : this.category()}),
      ...(this.search() && {search: this.search()}),
      sort : this.sort(),
      limit : this.limit(),
      page : this.page(),
    }
  }))
  product = httpResource<ApiResponse<productModel>>(() => `${this.apiLink}/${this.id()}`) 

  async createProduct (product:FormData) {
    const res = await firstValueFrom(this.http.post(this.apiLink,product))
    this.products.reload()
    return res 
  }

  async updateProduct (product:FormData) {                       
    const res = await firstValueFrom(this.http.patch(`${this.apiLink}/${this.id()}`,product)) 
    this.products.reload()                                      
    this.product.reload()                                       
    return res                                             
  }

  async deleteProduct () {                                       
    const res = await firstValueFrom(this.http.delete(`${this.apiLink}/${this.id()}`)) 
    this.products.reload()                                       
    return res                                                   
  }

  async softDeleteProduct () {                                  
    const res = await firstValueFrom(this.http.patch(`${this.apiLink}/${this.id()}`, {isDeleted : true})) 
    this.products.reload()                                      
    return res                                                   
  }
}
