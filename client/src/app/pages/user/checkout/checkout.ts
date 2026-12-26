import { CurrencyPipe } from '@angular/common'
import { Component, inject, signal } from '@angular/core'
import { FormField, form, minLength, required, submit } from '@angular/forms/signals'
import { Router, RouterLink } from '@angular/router'
import { toast } from 'ngx-sonner'
import { IShippingAddress } from '../../../models/iorder'
import { CartService } from '../../../services/cart-service'
import { OrderService } from '../../../services/order-service'

@Component({
  imports: [FormField, CurrencyPipe, RouterLink],
  selector: 'app-checkout',
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  cartService = inject(CartService)
  orderService = inject(OrderService)
  router = inject(Router)

  shippingModel = signal<IShippingAddress>({
    name : "",
    phone : "",
    city : "",
    street : "",
    postalCode : ""
  })

  checkoutForm = form(this.shippingModel, schema => {
    required(schema.name, { message : 'Name is Required' })
    required(schema.phone, { message : 'Phone is Required' })
    required(schema.city, { message : 'City is Required' })
    required(schema.street, { message : 'Street is Required' })
    minLength(schema.name, 3, { message : 'name must be 3 char or more' })
    minLength(schema.phone, 11, { message : 'phone must be 11 char or more' })
  })

  showError (field : any) {
    return field.errors().length && (field.touched() || field.dirty())
  }

  onSubmit (event : SubmitEvent) {
    event.preventDefault()
    submit(this.checkoutForm, async res => {
      if (!this.cartService.items().length) {
        toast.error('Your cart is empty')
        return
      }
      try {
        await this.orderService.createOrder({ items : this.cartService.items(), shippingAddress : res().value() })
        this.cartService.clear()
        toast.success('Order is created successfully')
        this.router.navigateByUrl('/my-orders')
      } catch (error : any) {
        console.error(error)
        toast.error(`Error : ${error.error.message}`)
      }
    })
  }
}
