
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../services/product-service'; // [filled to compile] was '../../services/...' on screen, which points at components/services/   // [not shown in video] — import added later, line never on screen
@Component({
  imports: [FormsModule],
  selector: 'app-search',
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export class Search {
  productService = inject(ProductService)    // line 11 — argument partly covered by a tooltip
}
