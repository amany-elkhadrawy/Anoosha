import { Service, effect, signal } from '@angular/core'


const THEME_KEY = "theme"
export type ThemeName = "light" | "dark"

@Service()
export class ThemeService {
  theme = signal<ThemeName>(this.readTheme())

  constructor() {
    // the effect runs once at start-up and again on every toggle
    effect(() => {
      const theme = this.theme()
      document.documentElement.setAttribute("data-theme", theme)
      localStorage.setItem(THEME_KEY, theme)
    })
  }

  toggle () {
    this.theme.set(this.theme() === "dark" ? "light" : "dark")
  }

  isDark () {
    return this.theme() === "dark"
  }

  private readTheme () : ThemeName {
    const saved = localStorage.getItem(THEME_KEY)
    return saved === "dark" ? "dark" : "light"
  }
}
