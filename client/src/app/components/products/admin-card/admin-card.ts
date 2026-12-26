import { Component, inject, input } from '@angular/core'; 
import { NgbModal } from '@ng-bootstrap/ng-bootstrap'; 
import { ProductService } from '../../../services/product-service'; 
import { productModel } from '../../../models/api-response'; 
import { AddModal } from '../add-modal/add-modal'; 
import { EditModal } from '../edit-modal/edit-modal'; 
import { DeleteModal } from '../delete-modal/delete-modal'; 

@Component({
  selector: 'app-admin-card', 
  imports: [], 
  styleUrl: './admin-card.css', 
  templateUrl: './admin-card.html', 
})
export class AdminCard {
  product = input.required<productModel>()
  private modalService = inject(NgbModal);
  productsService = inject(ProductService)

  openAdd() { 
    const modalRef = this.modalService.open(AddModal);
  }
  openEdit(id:string) {
    const modalRef = this.modalService.open(EditModal);
    this.productsService.id.set(id)
  }
  openDelete(id:string) {
    const modalRef = this.modalService.open(DeleteModal);
    this.productsService.id.set(id)
  }
}
