import { Component, input } from '@angular/core'

@Component({
  imports: [],
  selector: 'app-stat-card',
  styleUrl: './stat-card.css',
  templateUrl: './stat-card.html',
})
export class StatCard {
  label = input.required<string>()
  value = input.required<string | number | null>()
  icon = input("bi bi-graph-up")
  color = input("primary")
}
