export interface ICategory {
parentCategory: any;
id: any;
  _id: string;
  name: string;
  gender?: 'men' | 'women';
  parentId?: string | null;
  isActive: boolean;
  isDeleted: boolean;
  slug?: string;



  description?: string;

  createdAt?: string;
  updatedAt?: string;
  route?: string;
  subcategories?: ICategory[];
  products?: any[]; 
}

export interface ICategoriesRes {
  data: ICategory[];
}

