import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { form, required, minLength, submit, FormField } from '@angular/forms/signals';
import { toast } from 'ngx-sonner';
import { AuthService } from '../../../services/auth-service';
import { IUser } from '../../../models/iuser';

@Component({
  imports: [FormField],
  selector: 'app-forget-password',
  styleUrl: './forget-password.css',
  templateUrl: './forget-password.html',
})
export class ForgetPassword {

  authService = inject(AuthService)
  router = inject(Router)
  sent = signal(false)
  sentTo = signal('')
  forgetPasswordModel = signal<Pick<IUser,"email"|"password">>({
    email : "",
    password : ""
  })
  forgetPasswordForm = form(this.forgetPasswordModel, schema => {
    required(schema.email,{message:"email is required"});
  })

  showError (field:any) {
    return field.errors().length && (field.touched() || field.dirty())
  }
  onSubmit(event:SubmitEvent) {
    event.preventDefault()
    submit(this.forgetPasswordForm, async (res) => {
      try {
        await this.authService.forgetPassword(res().value())
        this.sentTo.set(res().value().email)
        this.sent.set(true)
        toast.success('Link sent to your email')
      } catch (error:any) {
        toast.error(error.error.message)
        console.error(error);
      }
    })
  }
  sendAgain () {
    this.sent.set(false)
  }
}
