import { HttpClient, httpResource } from '@angular/common/http'
import { inject, Service, signal } from '@angular/core'
import { firstValueFrom } from 'rxjs'
import { environment } from '../../environments/environment.development'
import { ApiResponse } from '../models/api-response'
import { ICartItem } from '../models/icart'
import { ApiResponseOrders, IOrder, IShippingAddress, OrderStatus } from '../models/iorder'
import { AuthService } from './auth-service'

@Service()
export class OrderService {
  private http = inject(HttpClient)
  private authService = inject(AuthService)
  apiLink = `${environment.apiLink}/orders`
  id = signal<string | undefined>("")
  myOrders = httpResource<ApiResponseOrders>(() => this.authService.isLogged() ? `${this.apiLink}/me` : undefined)
  orders = httpResource<ApiResponseOrders>(() => this.authService.getPayloadFromToken()?.role === "admin" ? this.apiLink : undefined)
  order = httpResource<ApiResponse<IOrder>>(() => this.id() ? `${this.apiLink}/${this.id()}` : undefined)

  async createOrder (order : { items : ICartItem[], shippingAddress : IShippingAddress }) {
    const res = await firstValueFrom(this.http.post(this.apiLink, order))
    this.myOrders.reload()
    this.orders.reload()
    return res
  }

  async updateStatus (id : string , status : OrderStatus) {
    const res = await firstValueFrom(this.http.patch(`${this.apiLink}/${id}/status`, { status }))
    this.orders.reload()
    this.order.reload()
    return res
  }
}
