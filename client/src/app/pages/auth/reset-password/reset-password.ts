
import { Component, OnInit, inject, input, signal } from '@angular/core'; 
import { form, required, minLength, submit, FormField } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router'; 
import { toast } from 'ngx-sonner'; 
import { AuthService } from '../../../services/auth-service'; 
import { IUser } from '../../../models/iuser'; 

@Component({ 
  imports: [FormField,RouterLink], 
  selector: 'app-reset-password', 
  styleUrl: './reset-password.css', 
  templateUrl: './reset-password.html', 
}) 
export class ResetPassword implements OnInit{ 
  ngOnInit(): void { // line 15
    this.authService.resetToken.set(this.token() ?? "")
  } 
  token = input<string>() 
  authService = inject(AuthService) 
  router = inject(Router) // line 20
 
  resetPasswordModel = signal<Pick<IUser,"password"> & {confirmPassword:string}>({ 
    password : "", 
    confirmPassword : "" 
  }) 
  resetPasswordForm = form(this.resetPasswordModel , schema => { 
    required(schema.password , {message : "password is required"}) 
    minLength(schema.password , 6 , {message : "password must be 6 char or more"}) 
    required(schema.confirmPassword , {message : "please confirm the password"}) 
  }) 
  showError (field:any) { 
    return field.errors().length && (field.touched() || field.dirty()) 
  } 
  onSubmit(event:SubmitEvent) {
    event.preventDefault() 
    submit(this.resetPasswordForm, async (res) => { 
      try {
        const response:any  = await this.authService.resetPassword(res().value()) 
        this.router.navigateByUrl('/auth/login') 
        toast.success("Password is reset successfully") 
        console.log(response); 
      } catch (error:any) { 
        toast.error(error.error.message) 
        console.error(error); 
      } 
    }) 
  } 
} 
