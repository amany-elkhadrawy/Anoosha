import { Component, inject, input, OnInit } from '@angular/core'
import { RouterLink } from '@angular/router'
import { OrderSummary } from '../../../components/orders/order-summary/order-summary'
import { Placeholder } from '../../../components/placeholder/placeholder'
import { OrderService } from '../../../services/order-service'

@Component({
  imports: [OrderSummary, RouterLink, Placeholder],
  selector: 'app-order-details',
  styleUrl: './order-details.css',
  templateUrl: './order-details.html',
})
export class OrderDetails implements OnInit {
  orderService = inject(OrderService)
  id = input<string>()

  ngOnInit(): void {
    this.orderService.id.set(this.id())
  }
}
