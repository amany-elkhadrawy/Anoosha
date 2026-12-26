import { Component, effect, input, output, signal } from '@angular/core'
import { productModel } from '../../../models/api-response'


export interface IProductImages {
  files : File[]
  removed : string[]
}



@Component({
  imports: [],
  selector: 'app-product-images',
  styleUrl: './product-images.css',
  templateUrl: './product-images.html',
})
export class ProductImages {
  product = input<productModel | undefined>()
  imagesChange = output<IProductImages>()
  files = signal<File[]>([])
  previews = signal<string[]>([])
  oldImages = signal<{ url : string, public_id? : string }[]>([])
  removed = signal<string[]>([])
  imagesError = signal("")

  constructor() {
    effect(() => {
      const product = this.product()
      this.oldImages.set(product?.images ?? [])
      this.files.set([])
      this.previews.set([])
      this.removed.set([])
      this.imagesError.set("")
    })
  }

  onImagesChange (event : Event) {
    const input = event.target as HTMLInputElement
    this.imagesError.set("")
    for (const file of Array.from(input.files ?? [])) {
      if (!file.type.startsWith("image/")) {
        this.imagesError.set("File must be image only")
        continue
      }
      if (file.size > 5 * 1024 * 1024) {
        this.imagesError.set("File must be below 5MB")
        continue
      }
      if (this.files().length >= 5) {
        this.imagesError.set("You can upload 5 images only")
        continue
      }
      this.files.set([...this.files(), file])
      this.previews.set([...this.previews(), URL.createObjectURL(file)])
    }
    input.value = ""
    this.emit()
  }

  removePreview (index : number) {
    URL.revokeObjectURL(this.previews()[index])
    this.files.set(this.files().filter((file, i) => i !== index))
    this.previews.set(this.previews().filter((preview, i) => i !== index))
    this.emit()
  }


  removeOldImage (index : number) {
    const image = this.oldImages()[index]
    if (image?.public_id) {
      this.removed.set([...this.removed(), image.public_id])
    }
    this.oldImages.set(this.oldImages().filter((oldImage, i) => i !== index))
    this.emit()
  }

  private emit () {
    this.imagesChange.emit({ files : this.files(), removed : this.removed() })
  }
}