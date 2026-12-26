import { Component, inject } from '@angular/core'; 
import { NgbModal } from '@ng-bootstrap/ng-bootstrap'; 
import { ProductService } from '../../../services/product-service'; 
import { AddModal } from '../../../components/products/add-modal/add-modal'; 
import { AdminCard } from '../../../components/products/admin-card/admin-card'; 
import { Placeholder } from '../../../components/placeholder/placeholder'; 

@Component({ // [not shown in video]
  imports: [AdminCard, Placeholder],                             
  selector: 'app-manage-products',                               
  styleUrl: './manage-products.css',                             
  templateUrl: './manage-products.html',                         
})                                                               
export class ManageProducts {                                    
  productsService = inject(ProductService)                       
  private modalService = inject(NgbModal);                       

  openAdd() {                                                    
    const modalRef = this.modalService.open(AddModal);           
  }                                                              
}
