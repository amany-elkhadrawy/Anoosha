
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router'; 

@Component({
  imports: [RouterLink], 
  selector: 'app-error',
  styleUrl: './error.css',
  templateUrl: './error.html',
})
export class Error {
  constructor(private router:Router) {} 

  backToHome () { 
   
    this.router.navigateByUrl("/home") 
  }
}
