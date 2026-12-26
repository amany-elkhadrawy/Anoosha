
import { Component, effect, inject, input, output, signal } from '@angular/core'; 
import { FormField, form, min, minLength, required, submit } from '@angular/forms/signals';
import { ProductService } from '../../../services/product-service'; 
import { productModel } from '../../../models/api-response'; 
import { IProductImages, ProductImages } from '../product-images/product-images';
@Component({
  selector: 'app-product-form',
  imports: [FormField, ProductImages], 
  styleUrl: './product-form.css',
  templateUrl: './product-form.html',
})
export class ProductForm {
  productService = inject(ProductService)
  product = input<productModel | undefined>() 
  imageFile = signal<File | null>(null); 
  imagePreview = signal("") 
  imageError = signal("") 
  productImages = signal<IProductImages>({ files : [], removed : [] })
  addProduct = output<FormData>() 
  submittedProduct = output<FormData>() 

  constructor() {
    effect(() => { 
      const product = this.product() 
      this.productModel.set({
        name : product?.name ?? "", 
        price : product?.price ?? 0, 
        category : product?.category ?? "", 
        description : product?.description ?? "" 
      })
      this.imageFile.set(null) 
      this.imageError.set("") 
    })
  }

  productModel = signal<Omit<productModel,"image"|"_id">>({ 
    name : "", 
    price : 0, 
    category : "", 
    description : "", 
  })

  productForm = form(this.productModel , schema => { 
   
    required(schema.name , {message : 'Name is Required'}) 
    required(schema.price , {message : 'Price is Required'}) 
    required(schema.category , {message : 'Category is Required'}) 
    required(schema.description , {message : 'Description is Required'}) 
    minLength(schema.name,3 ,{message:"name must be 3 char or more"}) 
    minLength(schema.description,3 ,{message:"description must be 3 char or more"}) 
    min(schema.price,1, {message:"price must be positive value"}) 
  })

  onImageChange (event:Event) {                                 
    const input = event.target as HTMLInputElement              
    const file = input.files?.[0]                               
    if (!file) return;                                          
    if (!(file.type.startsWith("image/"))) {                    
      
      this.imageError.set("File must be image only")            
      input.value = ""                                          
      return;                                                   
    }                                                           
    if (file.size > 5 * 1024 *1024) {                           
      this.imageError.set("File must be below 5MB")             
      input.value = ""                                          
      return;                                                   
    }                                                           
    this.imageFile.set(file)                                    
    this.imagePreview.set(URL.createObjectURL(file))            
  }

  showError (field:any) {                                      
    return field.errors().length && (field.touched() || field.dirty()) 
  }                                                             

  onSubmit(event:SubmitEvent) {                                 
    event.preventDefault()                                      
    submit(this.productForm,async res => {                      
      const productData = res().value()                         
      if (!this.product() && !this.imageFile()) {               
        this.imageError.set('Image must be included')           
        return;                                                 
      }                                                         
      const finalProduct = new FormData()                       
      finalProduct.append("name" , productData.name)            
      finalProduct.append("price" , String(productData.price))  
      finalProduct.append("category" , productData.category)    
      finalProduct.append("description" , productData.description) 
      if (this.imageFile()) {                                   
        finalProduct.append("image" , this.imageFile()!)        
      }                                                         
      for (const file of this.productImages().files) {
        finalProduct.append("images" , file)
      }
      finalProduct.append("removeImages" , JSON.stringify(this.productImages().removed))
      this.addProduct.emit(finalProduct)                        
      this.submittedProduct.emit(finalProduct)                  
    })
  }
}
