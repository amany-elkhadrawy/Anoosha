
import { HttpClient } from '@angular/common/http'; 
import { inject, Service, signal } from '@angular/core'; 
import { firstValueFrom } from 'rxjs'; 
import { environment } from '../../environments/environment.development'; 
import { IUser } from '../models/iuser';

@Service()
export class AuthService {

  http = inject(HttpClient)
  apiLink = `${environment.apiLink}/auth`
  resetToken = signal("")

  async signup (data:Pick<IUser,"name"|"email"|"password">) {
    return await firstValueFrom(this.http.post(`${this.apiLink}/signup`,data))
  }
  async login (data:Pick<IUser,"email"|"password">) {
    return await firstValueFrom(this.http.post(`${this.apiLink}/login`,data))
  }
  async confirmEmail (data:Pick<IUser,"email"|"confirmOTP">) {
    return await firstValueFrom(this.http.post(`${this.apiLink}/confirm-email`,data)) 
  }
  async forgetPassword (data:Pick<IUser,"email">) {
    return await firstValueFrom(this.http.post(`${this.apiLink}/forget-password`,data))
  }
  async resendOTP (data:Pick<IUser,"email">) {
    return await firstValueFrom(this.http.post(`${this.apiLink}/resend-otp`,data))
  }
  async resetPassword (data:Pick<IUser,"password">) {
    return await firstValueFrom(this.http.patch(`${this.apiLink}/reset-password/${this.resetToken()}`,data))
  }

  async getProfile () { 
    return await firstValueFrom(this.http.get(`${this.apiLink}/me`,{
      headers : {"authorization" : `Bearer ${this.getToken()}`}
    }))
  }

  getToken () {
    return localStorage.getItem("token")
  }

  logout () { 
    localStorage.removeItem("token") 
  }

  isLogged () {
    return !!localStorage.getItem("token") 
  }

  getPayloadFromToken () { 
    const token = this.getToken()
    if (!token) return null
    try {
      const payload = token.split(".")[1]
      return JSON.parse(atob(payload))
    } catch (error) {
      console.error(error);
      return null
    }
  }
}
