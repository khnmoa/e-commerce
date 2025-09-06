
export interface IProduct {
id: any|string;
  data: any;
stock_quantity: any;
  _id: string;
  name: string;
  description: string;
     price:number;
  images: string[];
  categoryId: string;
  stock: number;
  isActive: boolean;
  isDeleted: boolean;
  createdAt?: string;
    route:string;
}
export interface ProductListResponse {
  status: string;
  results: number;
  data: {
    products: IProduct[];
  };
   msg:string;

}


