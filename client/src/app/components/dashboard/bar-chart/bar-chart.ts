import { Component, computed, input } from '@angular/core'

@Component({
  imports: [],
  selector: 'app-bar-chart',
  styleUrl: './bar-chart.css',
  templateUrl: './bar-chart.html',
})
export class BarChart {
  title = input("")
  data = input<{ label : string, value : number }[]>([])
  max = computed(() => Math.max(...this.data().map(item => item.value), 1))

  height (value : number) {
    return `${Math.max((value / this.max()) * 100, 2)}%`
  }
}
