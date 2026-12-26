
import { Component, inject } from '@angular/core';                       
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';             
import { toast } from 'ngx-sonner';                                      
import { ProductService } from '../../../services/product-service';      

@Component({                                                             
  selector: 'app-delete-modal',                                          
  imports: [],                                                           
  styleUrl: './delete-modal.css',                                        
  templateUrl: './delete-modal.html',                                    
})                                                                    
export class DeleteModal {                                            
  activeModal = inject(NgbActiveModal)                                
  productService = inject(ProductService)                             

  async deleteProduct() {                                             
    try {                                                             
      const res = await this.productService.deleteProduct()           
      toast.success('Product deleted successfully')                   
      this.activeModal.close()                                        
      return res                                                      
    } catch (error:any) {                                             
      console.error(error);                                           
      toast.error(error.error.message)                                
    }                                                                  
    return null                                                        
  }                                                                    
}                                                                      
