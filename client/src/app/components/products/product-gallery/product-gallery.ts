import { Component, computed, DestroyRef, effect, ElementRef, inject, input, signal, viewChild, viewChildren } from '@angular/core'
import { productModel } from '../../../models/api-response'

@Component({
  imports: [],
  selector: 'app-product-gallery',
  styleUrl: './product-gallery.css',
  templateUrl: './product-gallery.html',
})
export class ProductGallery {
  product = input<productModel | undefined>()
  selected = signal("")
 

  images = computed(() => {
    const product = this.product()
    const list = (product?.images ?? []).map(image => image.url).filter(url => !!url)
    if (list.length) return list
    return product?.image?.url ? [product.image.url] : []
  })

  
  index = computed(() => Math.max(0, this.images().indexOf(this.selected())))
  count = computed(() => this.images().length)

  
  track = computed(() => 'translate3d(' + (-this.index() * 100) + '%, 0, 0)')


  private readonly stepMs = 4000
  private paused = signal(false)
  private restarted = signal(0) 
  private motionQuery = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null
  private reduced = signal(this.motionQuery?.matches ?? false)
  private destroyRef = inject(DestroyRef)

 
  private strip = viewChild<ElementRef<HTMLElement>>("strip")
  private thumbs = viewChildren<ElementRef<HTMLElement>>("thumb")

  constructor() {
    effect(() => this.selected.set(this.images()[0] ?? ""))

    
    if (this.motionQuery) {
      const query = this.motionQuery
      const onChange = () => this.reduced.set(query.matches)
      query.addEventListener("change", onChange)
      this.destroyRef.onDestroy(() => query.removeEventListener("change", onChange))
    }

    
    effect(onCleanup => {
      this.restarted()
      const canAdvance = this.images().length > 1 && !this.paused() && !this.reduced()
      if (!canAdvance) return
      const id = setInterval(() => this.advance(), this.stepMs)
      onCleanup(() => clearInterval(id))
    })

    
    effect(() => {
      const strip = this.strip()?.nativeElement
      const thumb = this.thumbs().at(this.index())?.nativeElement
      if (!strip || !thumb) return
      const left = thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2
      strip.scrollTo({ left: Math.max(0, left), behavior: this.reduceMotion() ? "auto" : "smooth" })
    })
  }

  
  select (image : string) {
    this.selected.set(image)
    this.restart()
  }

  // the timer's own move: no restart, or the interval would rebuild itself on every tick
  private advance () {
    const list = this.images()
    if (list.length < 2) return
    this.selected.set(list[(this.index() + 1) % list.length])
  }

  private restart () {
    this.restarted.update(count => count + 1)
  }

  pause () { this.paused.set(true) }
  resume () { this.paused.set(false) }

  onFocusOut (event : FocusEvent) {
    const next = event.relatedTarget as Node | null
    const gallery = event.currentTarget as HTMLElement | null
    if (next && gallery && gallery.contains(next)) return // focus only moved inside the gallery
    this.resume()
  }

  step (delta : number) {
    const list = this.images()
    if (list.length < 2) return
    const next = (this.index() + delta + list.length) % list.length
    this.selected.set(list[next])
    this.restart() 
  }

  onKey (event : KeyboardEvent) {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      this.step(1)
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      this.step(-1)
    }
  }

  private startX = 0
  private startY = 0

  onPointerDown (event : PointerEvent) {
    this.startX = event.clientX
    this.startY = event.clientY
  }

  onPointerUp (event : PointerEvent) {
    const dx = event.clientX - this.startX
    const dy = event.clientY - this.startY
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return
    this.step(dx < 0 ? 1 : -1)
  }

  
  private reduceMotion () {
    return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches
  }
}
