

export interface IUser {
image: any;
  exp: any;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: 'user' | 'admin';
  createdAt?: string;
}

export interface IRegister {
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
}

export interface ILogin {
  email: string;
  password: string;
}



export interface ILoginRes {
    message:string;
    token:string;
}


export interface IRegisterRes {
    msg:string
}


export interface IUserData{
    id:string;
    role:string;
    name:string;
    phoneNumber:string;
    email:string;
    shippingAddress:string;
    exp:number;
}
export interface IUserDataRes{
    msg:string;
    data:IUserData
}
export interface UserReport {
  status: string;
  totalUsers: number;
  newUsersThisMonth: number;
}
