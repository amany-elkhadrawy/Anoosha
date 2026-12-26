import { CurrencyPipe, DatePipe } from '@angular/common'
import { Component, inject } from '@angular/core'
import { NgbModal } from '@ng-bootstrap/ng-bootstrap'
import { toast } from 'ngx-sonner'
import { OrderDetailsModal } from '../../../components/orders/order-details-modal/order-details-modal'
import { Placeholder } from '../../../components/placeholder/placeholder'
import { OrderStatus } from '../../../models/iorder'
import { OrderService } from '../../../services/order-service'

@Component({
  imports: [CurrencyPipe, DatePipe, Placeholder],
  selector: 'app-manage-orders',
  styleUrl: './manage-orders.css',
  templateUrl: './manage-orders.html',
})
export class ManageOrders {
  orderService = inject(OrderService)
  private modalService = inject(NgbModal)
  statuses : OrderStatus[] = ["pending", "confirmed", "shipped", "delivered", "cancelled"]

  openDetails(id : string) {
    const modalRef = this.modalService.open(OrderDetailsModal);
    this.orderService.id.set(id)
  }

  async changeStatus(id : string , event : Event) {
    const status = (event.target as HTMLSelectElement).value as OrderStatus
    try {
      await this.orderService.updateStatus(id, status)
      toast.success('Order status is updated successfully')
    } catch (error : any) {
      console.error(error)
      toast.error(`Error : ${error.error.message}`)
    }
  }
}
