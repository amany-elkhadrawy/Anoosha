import { CurrencyPipe, DatePipe } from '@angular/common'
import { Component, computed, inject, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { Placeholder } from '../../../components/placeholder/placeholder'
import { StatusBadge } from '../../../components/orders/status-badge/status-badge'
import { OrderService } from '../../../services/order-service'
import { OrderStatus } from '../../../models/iorder'

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink, StatusBadge, Placeholder],
  selector: 'app-my-orders',
  styleUrl: './my-orders.css',
  templateUrl: './my-orders.html',
})
export class MyOrders {
  orderService = inject(OrderService)

  
  activeStatus = signal<OrderStatus | "all">("all")

  tabs = computed(() => {
    const orders = this.orderService.myOrders.value()?.data ?? []
    const statuses : OrderStatus[] = ["pending", "confirmed", "shipped", "delivered", "cancelled"]
    return [
      { status : "all" as const , label : "All" , count : orders.length },
      ...statuses.map(status => ({
        status ,
        label : status.charAt(0).toUpperCase() + status.slice(1) ,
        count : orders.filter(order => order.status === status).length
      }))
    ]
  })

  visibleOrders = computed(() => {
    const orders = this.orderService.myOrders.value()?.data ?? []
    const status = this.activeStatus()
    return status === "all" ? orders : orders.filter(order => order.status === status)
  })
}
