import { Component } from '@angular/core';
import { inject, signal } from '@angular/core'; 
import { form, minLength, required, submit } from '@angular/forms/signals'; 
import { Router } from '@angular/router'; 
import { toast } from 'ngx-sonner'; 
import { FormField } from '@angular/forms/signals';
import { RouterLink } from '@angular/router'; 
import { IUser } from '../../../models/iuser';
import { AuthService } from '../../../services/auth-service'; 

@Component({
  imports: [FormField, RouterLink], 
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {
  authService = inject(AuthService) 
  router = inject(Router) 

  signupModel = signal<Pick<IUser, "name"|"email"|"password">>({
    name: "",
    email: "",
    password: ""
  })

  signupForm = form(this.signupModel,schema => {
    required(schema.name,{message:"name is required"});
    required(schema.email,{message:"email is required"});
    required(schema.password, {message: "password is required"});
    minLength(schema.name ,3 ,{message : "name must be 3 char or more"});
    minLength(schema.password ,6 ,{message : "password must be 6 char or more"});
  })

  showError (field:any) {
    return field.errors().length && (field.touched() || field.dirty())
  }

  onSubmit(event:SubmitEvent) {
    event.preventDefault()
    submit(this.signupForm, async (res) => {
      try {
        await this.authService.signup(res().value())
        sessionStorage.setItem('email', res().value().email)
        toast.success('Account created. Check your email for the 6-digit code.')
        this.router.navigateByUrl('/auth/confirm-email')
      } catch (error:any) {
        console.error(error);
        toast.error(error.error.message)
      }
    })
  }
}
