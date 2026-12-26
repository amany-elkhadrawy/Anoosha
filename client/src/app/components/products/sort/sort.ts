
import { Component, inject } from '@angular/core';
import { ProductService } from '../../../services/product-service'; // [filled to compile] was '../../services/...' on screen, which points at components/services/
import { FormsModule } from '@angular/forms';   // [not shown in video] — required by imports: [FormsModule]

@Component({
  imports: [FormsModule],        // line 5 — only "F" was visible; completion, not read on screen
  selector: 'app-sort',
  styleUrl: './sort.css',
  templateUrl: './sort.html',
})
export class Sort {
  productService = inject(ProductService)
}
