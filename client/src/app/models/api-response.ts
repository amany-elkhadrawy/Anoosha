import { IProduct } from './iproduct'

export type productModel = Omit<IProduct,'isDeleted'|'createdAt'|'updatedAt'>   
export interface ApiResponse<T> {          
  success : boolean ,                      
  data? : T ,                              
  message? :string                         
}                                          

export interface ApiResponseProducts {     
  success : boolean                        
  data : productModel[],                   
  productsCount : number                   
}                                          
