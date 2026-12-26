import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { IUser } from '../../../models/iuser';
import { toast } from 'ngx-sonner';
import { form, FormField, minLength, required, submit } from '@angular/forms/signals';

@Component({
  imports: [FormField, RouterLink],
  selector: 'app-confirm-email',
  styleUrl: './confirm-email.css',
  templateUrl: './confirm-email.html',
})
export class ConfirmEmail {
  authService = inject(AuthService);
  router = inject(Router);
  email = signal(sessionStorage.getItem('email') || '');
  resending = signal(false);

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
    if (!this.email()) {
      toast.error('Your email was not saved, please sign up again');
      this.router.navigateByUrl('/auth/signup');
      return;
    }
    submit(this.confirmEmailForm, async (res) => {
      try {
        const confirmOTP = res().value();
        await this.authService.confirmEmail({
          email: this.email(),
          confirmOTP: confirmOTP.confirmOTP,
        });
        sessionStorage.removeItem('email');
        toast.success('Email confirmed. Please sign in.');
        this.router.navigateByUrl('/auth/login');
      } catch (error: any) {
        toast.error(error.error.message);
      }
    });
  }

  async resend() {
    if (!this.email() || this.resending()) return;
    this.resending.set(true);
    try {
      await this.authService.resendOTP({ email: this.email() });
      toast.success('New code sent to ' + this.email());
    } catch (error: any) {
      toast.error(error.error.message);
    } finally {
      this.resending.set(false);
    }
  }
}
