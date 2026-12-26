import { CurrencyPipe } from '@angular/common'
import { Component, computed, inject } from '@angular/core'
import { BarChart } from '../../../components/dashboard/bar-chart/bar-chart'
import { LineChart } from '../../../components/dashboard/line-chart/line-chart'
import { StatCard } from '../../../components/dashboard/stat-card/stat-card'
import { Placeholder } from '../../../components/placeholder/placeholder'
import { StatsService } from '../../../services/stats-service'

@Component({
  imports: [CurrencyPipe, StatCard, BarChart, LineChart, Placeholder],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  statsService = inject(StatsService)
  stats = computed(() => this.statsService.stats.value()?.data)
  statusData = computed(() => (this.stats()?.ordersByStatus ?? []).map(item => ({ label : item.status, value : item.count })))
  daysData = computed(() => (this.stats()?.last7Days ?? []).map(item => ({ label : item.date.slice(5), value : item.revenue })))
}
