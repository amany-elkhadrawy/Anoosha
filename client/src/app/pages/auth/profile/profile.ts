import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, NgTemplateOutlet } from '@angular/common'; 
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth-service';
import { OrderService } from '../../../services/order-service'; 
import { StatusBadge } from '../../../components/orders/status-badge/status-badge';
import { Reveal } from '../../../directives/reveal';

type profileSection = "profile" | "addresses" | "payment" | "notifications" | "orders"

interface savedAddress {
  id : number
  label : string
  name : string
  street : string
  city : string
  postalCode : string
  phone : string
  isDefault : boolean
}

@Component({
  imports: [RouterLink, CurrencyPipe, DatePipe, NgTemplateOutlet, StatusBadge, Reveal],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  authService = inject(AuthService)
  router = inject(Router)
  orderService = inject(OrderService) 
  user = this.authService.getPayloadFromToken() 

  logout () {
    this.authService.logout()
    this.router.navigateByUrl("/auth/login")
  }

  // ------------------------------------------------------------------ tabs
  sections : { id : profileSection, label : string, icon : string }[] = [
    { id : "profile", label : "Profile", icon : "bi-person" },
    { id : "addresses", label : "Addresses", icon : "bi-geo-alt" },
    { id : "payment", label : "Payment methods", icon : "bi-credit-card" },
    { id : "notifications", label : "Notifications", icon : "bi-bell" },
    { id : "orders", label : "Order history", icon : "bi-receipt" }
  ]
  section = signal<profileSection>("profile")

  // -------------------------------------------------------------- identity
  
  private claims = (this.user ?? {}) as Record<string, any>

  fullName = computed(() => {
    const claims = this.claims
    const first = String(claims["firstName"] ?? claims["first_name"] ?? "").trim()
    const last = String(claims["lastName"] ?? claims["last_name"] ?? "").trim()
    const together = `${first} ${last}`.trim()
    if (together) return together

    const named = String(claims["name"] ?? claims["fullName"] ?? claims["username"] ?? "").trim()
    if (named) return named

    // amany.elkhadrawy@example.com -> "Amany Elkhadrawy"
    const email = String(claims["email"] ?? "").trim()
    const local = email.includes("@") ? email.split("@")[0] : email
    const words = local
      .replace(/[._\-+]+/g, " ")
      .replace(/[0-9]+/g, " ")
      .trim()
      .split(/\s+/)
      .filter((part : string) => !!part)
      .map((part : string) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    if (words.length) return words.join(" ")

    return "My account"
  })

  initials = computed(() => this.fullName()
    .split(" ")
    .filter((part : string) => !!part)
    .slice(0, 2)
    .map((part : string) => part[0].toUpperCase())
    .join("") || "MA")

  avatarUrl = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
  avatarBroken = signal(false)
  role = computed(() => this.user?.role ?? "")
  orderCount = computed(() => this.orderService.myOrders.value()?.data.length ?? null)

  memberSince = computed(() => {
    const created = this.user?.createdAt
    if (!created) return ""
    const date = new Date(created)
    if (isNaN(date.getTime())) return ""
    return date.toLocaleDateString("en-GB", { month : "long", year : "numeric" })
  })

  // ------------------------------------------------------- personal details
  firstName = signal(this.fullName().split(" ")[0] ?? "")
  lastName = signal(this.fullName().split(" ").slice(1).join(" "))
  email = signal(this.user?.email ?? "")
  phone = signal("+20 100 123 4567") 
  detailsSaved = signal(false)
  detailsError = signal("")

  saveDetails (event : Event) {
    event.preventDefault()
    if (!this.firstName().trim() || !this.lastName().trim() || !this.email().trim()) {
      this.detailsError.set("First name, last name and email cannot be empty.")
      this.detailsSaved.set(false)
      return
    }
    this.detailsError.set("")
    this.detailsSaved.set(true)
    setTimeout(() => this.detailsSaved.set(false), 4000)
  }

  cancelDetails () {
    this.firstName.set(this.fullName().split(" ")[0] ?? "")
    this.lastName.set(this.fullName().split(" ").slice(1).join(" "))
    this.email.set(this.user?.email ?? "")
    this.phone.set("")
    this.detailsError.set("")
    this.detailsSaved.set(false)
  }

  // ---------------------------------------------------------------- addresses
  
  addresses = signal<savedAddress[]>([
    {
      id : 1,
      label : "Home",
      name : this.fullName(),
      street : "14 El Geish Street, Apt 3",
      city : "Zagazig",
      postalCode : "44511",
      phone : "+20 100 123 4567",
      isDefault : true
    },
    {
      id : 2,
      label : "Work",
      name : this.fullName(),
      street : "22 Ahmed Orabi Street, Floor 4",
      city : "Zagazig",
      postalCode : "44512",
      phone : "+20 100 123 4567",
      isDefault : false
    }
  ])
  addingAddress = signal(false)
  draftLabel = signal("Home")
  draftName = signal("")
  draftStreet = signal("")
  draftCity = signal("")
  draftPostal = signal("")
  draftPhone = signal("")
  addressError = signal("")

  startAddress () {
    this.addingAddress.set(true)
    this.addressError.set("")
  }

  saveAddress (event : Event) {
    event.preventDefault()
    if (!this.draftName().trim() || !this.draftStreet().trim() || !this.draftCity().trim()) {
      this.addressError.set("A name, a street and a city are needed.")
      return
    }
    const list = this.addresses()
    const next : savedAddress = {
      id : Date.now(),
      label : this.draftLabel().trim() || "Address",
      name : this.draftName().trim(),
      street : this.draftStreet().trim(),
      city : this.draftCity().trim(),
      postalCode : this.draftPostal().trim(),
      phone : this.draftPhone().trim(),
      isDefault : list.length === 0
    }
    this.addresses.set([...list, next])
    this.addingAddress.set(false)
    this.addressError.set("")
    this.draftName.set(""); this.draftStreet.set(""); this.draftCity.set(""); this.draftPostal.set(""); this.draftPhone.set("")
  }

  makeDefault (id : number) {
    this.addresses.set(this.addresses().map(address => ({ ...address, isDefault : address.id === id })))
  }

  removeAddress (id : number) {
    const left = this.addresses().filter(address => address.id !== id)
    if (left.length && !left.some(address => address.isDefault)) left[0].isDefault = true
    this.addresses.set(left)
  }

  // --------------------------------------------------------------- password
  currentPassword = signal("")
  newPassword = signal("")
  passwordMessage = signal("")
  passwordOk = signal(false)

  updatePassword (event : Event) {
    event.preventDefault()
    if (!this.currentPassword() || this.newPassword().length < 8) {
      this.passwordOk.set(false)
      this.passwordMessage.set("Enter your current password and a new one of at least 8 characters.")
      return
    }
    this.passwordOk.set(true)
    this.passwordMessage.set("Checked here only. This build does not send a password change.")
    this.currentPassword.set("")
    this.newPassword.set("")
  }

  // ------------------------------------------------------------ payment methods
  // DEMO CONTENT: one sample card so the tab is not empty. Only the last four digits exist
  // here, nothing is stored anywhere and no payment provider is connected.
  cards = signal([
    { id : 1, brand : "Visa", last4 : "4242", expiry : "09/28", isDefault : true }
  ])
  cardNotice = signal(false)

  addCard () {
    this.cardNotice.set(true)
  }

  // ---------------------------------------------------------- notifications
  
  orderUpdates = signal(true)
  newDrops = signal(true)
  smsAlerts = signal(false)
}
