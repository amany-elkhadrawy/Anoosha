import { Component, inject } from '@angular/core'; 
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap'; 
import { toast } from 'ngx-sonner'; 
import { ProductService } from '../../../services/product-service'; 
import { ProductForm } from '../product-form/product-form'; 

@Component({ 
  selector: 'app-add-modal', 
  imports: [ProductForm], 
  styleUrl: './add-modal.css', 
  templateUrl: './add-modal.html', 
}) 
export class AddModal {                                       
  activeModal = inject(NgbActiveModal);                       
  productService = inject(ProductService)                     
                                                              
                                                              
  async addProduct(data:FormData) {                           
    try {                                                     
      const res = await this.productService.createProduct(data)
      console.log(res);                                        
      toast.success('product is added successfully')           
    } catch (error:any) {                                      
      console.error(error);
      toast.error(`Error : ${error.error.message}`)
    }
  }
}
