import { ICartItem } from './icart'

export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"

export interface IShippingAddress {
  name : string
  phone : string
  city : string
  street : string
  postalCode : string
}


export interface IOrder {
  _id : string
  user : { _id : string, name : string, email : string }
  items : ICartItem[]
  shippingAddress : IShippingAddress
  total : number
  status : OrderStatus
  createdAt : Date
  updatedAt : Date
}

export interface ApiResponseOrders {
  success : boolean
  data : IOrder[]
}

export interface IStatusCount {
  status : OrderStatus
  count : number
}

export interface IDayStats {
  date : string
  orders : number
  revenue : number
}

export interface IStats {
  products : number
  users : number
  orders : number
  revenue : number
  ordersByStatus : IStatusCount[]
  last7Days : IDayStats[]
}
