import { CurrencyPipe, DatePipe } from '@angular/common'
import { Component, computed, inject } from '@angular/core'
import { RouterLink } from '@angular/router'
import { StatsService } from '../../../services/stats-service'
import { OrderService } from '../../../services/order-service'

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  statsService = inject(StatsService)
  orderService = inject(OrderService)

  stats = computed(() => this.statsService.stats.value()?.data)
  days = computed(() => this.stats()?.last7Days ?? [])

  statusRows = computed(() => {
    const rows = this.stats()?.ordersByStatus ?? []
    const max = Math.max(1, ...rows.map(row => row.count))
    return rows.map(row => ({
      label: row.status,
      value: row.count,
      pct: Math.round((row.count / max) * 100),
      isMax: row.count === max && row.count > 0,
    }))
  })

  weekRevenue = computed(() => this.days().reduce((sum, day) => sum + day.revenue, 0))
  weekOrders = computed(() => this.days().reduce((sum, day) => sum + day.orders, 0))

  rangeLabel = computed(() => {
    const days = this.days()
    if (!days.length) return ''
    const fmt = (iso: string) =>
      new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    return fmt(days[0].date) + ' – ' + fmt(days[days.length - 1].date)
  })

  points = computed(() => {
    const days = this.days()
    const max = Math.max(1, ...days.map(day => day.revenue))
    return days.map((day, index) => ({
      x: days.length > 1 ? (index / (days.length - 1)) * 100 : 0,
      y: 100 - (day.revenue / max) * 88,
      label: new Date(day.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    }))
  })

  linePoints = computed(() => this.points().map(point => `${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(' '))

  areaPoints = computed(() => {
    const line = this.linePoints()
    if (!line) return ''
    return `0,100 ${line} 100,100`
  })

  recentOrders = computed(() => {
    const list = this.orderService.orders.value()?.data ?? []
    return [...list]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
  })

  orderLabel (id: string) {
    return '#' + id.slice(-6).toUpperCase()
  }

  itemsLabel (order: any) {
    const items = order?.items ?? []
    if (!items.length) return 'No items'
    return items.map((item: any) => item.name).join(', ')
  }
}
