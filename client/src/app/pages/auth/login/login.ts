
import { Component, inject, signal } from '@angular/core'; 
import { Router, RouterLink } from '@angular/router'; 
import { form, required, minLength, submit, FormField } from '@angular/forms/signals'; 
import { toast } from 'ngx-sonner'; 
import { AuthService } from '../../../services/auth-service'; 
import { IUser } from '../../../models/iuser'; 

@Component({ // line 9
  imports: [FormField,RouterLink], 
  selector: 'app-login', 
  styleUrl: './login.css', 
  templateUrl: './login.html', 
}) // line 14
export class Login { 

  authService = inject(AuthService)
  router = inject(Router)
  loginModel = signal<Pick<IUser,"email"|"password">>({
    email : "",
    password : ""
  })

  loginForm = form(this.loginModel,schema => {
    required(schema.email,{message:"email is required"});
    required(schema.password,{message:"password is required"});
    minLength(schema.password ,6 ,{message : "password must be 6 char or more"});
  }) 
  showError (field:any) { 
    return field.errors().length && (field.touched() || field.dirty()) 
  }

  onSubmit(event:SubmitEvent) {
    event.preventDefault()
    submit(this.loginForm, async (res) => {
      try {
        const response:any  = await this.authService.login(res().value())
        localStorage.setItem("token",response.data)
        toast.success('Login successfully')
        const {role} = this.authService.getPayloadFromToken()
        if (role == "admin") {
          this.router.navigateByUrl('/admin')
        } else {
          this.router.navigateByUrl('/home')
        }
        console.log(response);
      } catch (error:any) {
        toast.error(error.error.message)
        console.error(error);
      }
    })
  }


}
