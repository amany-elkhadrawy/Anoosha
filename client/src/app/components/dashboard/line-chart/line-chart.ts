import { Component, computed, input } from '@angular/core'


@Component({
  imports: [],
  selector: 'app-line-chart',
  styleUrl: './line-chart.css',
  templateUrl: './line-chart.html',
})
export class LineChart {
  title = input("")
  data = input<{ label : string, value : number }[]>([])
  max = computed(() => Math.max(...this.data().map(item => item.value), 1))
  points = computed(() => {
    const data = this.data()
    return data.map((item, index) => {
      const x = data.length > 1 ? (index / (data.length - 1)) * 100 : 50
      const y = 100 - (item.value / this.max()) * 100
      return `${x},${y}`
    }).join(" ")
  })
}
