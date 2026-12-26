import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../services/auth-service';
import { Router } from '@angular/router';
import { IUser } from '../../../models/iuser';
import { toast } from 'ngx-sonner'; 
import { form, FormField, minLength, required, submit } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-confirm-email',
  styleUrl: './confirm-email.css',
  templateUrl: './confirm-email.html',
})
export class ConfirmEmail {
  authService = inject(AuthService);
  router = inject(Router);
  signupModel = signal<Pick<IUser, 'confirmOTP'>>({ 
    confirmOTP: '',
  });

  confirmEmailForm = form(this.signupModel, (schema) => { 
    required(schema.confirmOTP, { message: 'confirmOTP is required' });
    minLength(schema.confirmOTP, 6, { message: 'confirmOTP must be 6 char' });
  });

  showError(field: any) {
    return field.errors().length && (field.touched() || field.dirty());
  }

  onSubmit(event: SubmitEvent) {
    event.preventDefault();
    submit(this.confirmEmailForm, async (res) => { 
      try {
        const email = sessionStorage.getItem('email') || ""
        const confirmOTP = res().value()
        const response: any = await this.authService.confirmEmail({
          email,
          confirmOTP: confirmOTP.confirmOTP 
        });
        toast.success('Signup successfully,please check your email to confirm');
        this.router.navigateByUrl('/auth/confirm-email');
        console.log(response);
        sessionStorage.setItem('email', response?.data?.email);
      } catch (error: any) {
        toast.error(error.error.message);
      }
    })
  }
}
