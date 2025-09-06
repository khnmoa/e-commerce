import { IOrderItem } from "./order-item.model";
import { IUserData } from "./user.model";

export type OrderStatus =
  | 'pending'
  | 'preparing'
  | 'ready-for-shipping'
  | 'shipped'
  | 'received'
  | 'rejected'
  | 'cancelled';

export interface IOrderHistory {
  status: OrderStatus;
  changedBy: string;
  changedAt: string;
  reason?: string;
}

export interface IOrder {
  _id: string;
  userId?: string;
  user?: IUserData;
  items: IOrderItem[] | IOrderItemsResponse[];
  total?: number;
  totalPrice?: number;
  address?: string;
  shippingAddress?: string;
  status: OrderStatus | string;
  history?: IOrderHistory[];
  createdAt?: string;
}

export interface IOrderItems {
  productId: string;
  quantity: number;
  price: number;
}

export interface IOrderItemsResponse {
  product: {
    _id: string;
    name: string;
    price: number;
    route: string;
  };
  quantity: number;
  price: number;
}

export interface IOrderRes {
  msg: string;
  data: IOrder[];
}
