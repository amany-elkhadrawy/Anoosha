import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core'

@Directive({
  selector: '[appReveal]',
  host: { class: 'aura-reveal' },
})
export class Reveal implements OnInit, OnDestroy {
  delay = input<number | string>(0, { alias: 'appReveal' }) 
  private host = inject(ElementRef<HTMLElement>)
  private observer? : IntersectionObserver

  ngOnInit () {
    const element = this.host.nativeElement as HTMLElement
    const delay = Number(this.delay())
    element.style.setProperty('--aura-reveal-delay', `${Number.isFinite(delay) ? delay : 0}ms`)

    
    if (typeof IntersectionObserver === 'undefined') {
      element.classList.add('is-revealed')
      return
    }

    this.observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        element.classList.add('is-revealed')
        this.observer?.disconnect() // once only
        break
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 })

    this.observer.observe(element)
  }

  ngOnDestroy () {
    this.observer?.disconnect()
  }
}
