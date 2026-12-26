
export interface IProduct { 
 
  _id : string            
  name : string           
  price : number          
  category : string       
  description : string    
  image : { url : string }
  images? : { url : string, public_id? : string }[]
  isDeleted : boolean     
  createdAt : Date        
  updatedAt : Date        
}

export type ProductData = Omit<IProduct,"_id"|"createdAt"|"updatedAt"|"isDeleted">  
export type ProductDataImage = Omit<ProductData,"_id"|"image"> & {image: File}       
