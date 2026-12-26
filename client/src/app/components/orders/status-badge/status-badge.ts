import { Component, computed, input } from '@angular/core'
import { OrderStatus } from '../../../models/iorder'

@Component({
  imports: [],
  selector: 'app-status-badge',
  styleUrl: './status-badge.css',
  templateUrl: './status-badge.html',
})
export class StatusBadge {
  status = input.required<OrderStatus>()

  color = computed(() => {
    switch (this.status()) {
      case "pending": return "aura-status--pending"
      case "confirmed": return "aura-status--confirmed"
      case "shipped": return "aura-status--shipped"
      case "delivered": return "aura-status--delivered"
      default: return "aura-status--cancelled"
    }
  })
}
