import { Component, inject } from '@angular/core'; 
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { toast } from 'ngx-sonner'; 
import { ProductService } from '../../../services/product-service'; 
import { ProductForm } from '../product-form/product-form'; 

@Component({
  selector: 'app-edit-modal', 
  imports: [ProductForm], 
  styleUrl: './edit-modal.css', 
  templateUrl: './edit-modal.html', 
}) 
export class EditModal {
  activeModal = inject(NgbActiveModal); 
  productService = inject(ProductService) 
  editProduct(data:FormData) { return this.addProduct(data) } 

  async addProduct(data:FormData) { 
    try {
      const res = await this.productService.updateProduct(data)
      toast.success('product is updated successfully')
    } catch (error:any) {
      console.error(error);
      toast.error(`Error : ${error.error.message}`)
    }
  }
}
