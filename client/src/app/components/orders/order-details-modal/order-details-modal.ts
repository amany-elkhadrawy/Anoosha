import { Component, inject } from '@angular/core'
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap'
import { OrderService } from '../../../services/order-service'
import { OrderSummary } from '../order-summary/order-summary'

@Component({
  imports: [OrderSummary],
  selector: 'app-order-details-modal',
  styleUrl: './order-details-modal.css',
  templateUrl: './order-details-modal.html',
})
export class OrderDetailsModal {
  activeModal = inject(NgbActiveModal)
  orderService = inject(OrderService)
}
