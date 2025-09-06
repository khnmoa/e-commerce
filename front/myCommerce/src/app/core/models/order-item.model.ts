
export interface IOrderItem {
  _id?: string;
  product: {
    _id: string;
    name: string;
    price: number;
    image?: string;
  };
  quantity: number;
  price_at_purchase: number;
}
