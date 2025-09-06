export interface SalesReport {
  status: string;
  monthlySales: any[];
  overall: {
    totalRevenue: number;
    totalOrders: number;
  };
}
