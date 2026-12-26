import { CurrencyPipe, DatePipe } from '@angular/common'
import { Component, input } from '@angular/core'
import { IOrder } from '../../../models/iorder'
import { StatusBadge } from '../status-badge/status-badge'

@Component({
  imports: [CurrencyPipe, DatePipe, StatusBadge],
  selector: 'app-order-summary',
  styleUrl: './order-summary.css',
  templateUrl: './order-summary.html',
})
export class OrderSummary {
  order = input.required<IOrder>()
}
