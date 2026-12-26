export interface IUser {
  name : string ,
  email : string ,
  password : string ,
  role : string ,
  isDeleted : boolean ,
  createdAt : Date,
  updatedAt : Date,
  confirmOTP :string ,
  resetToken : string
}
