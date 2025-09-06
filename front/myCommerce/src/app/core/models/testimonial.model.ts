
export interface ITestimonial {
  data: ITestimonial[];
isDeleted: any;
message: any;
user: any;
  getAllTestimonials(): unknown;
  addTestimonial(value: Partial<{ message: string | null; rating: string | null; }>): unknown;
  _id: string;
  userId: string;
  content: string;
  rating?: number;
  isApproved: boolean;
  isSeen?: boolean;
  createdAt?: string;
}

export interface ITestimoinalsRes {
  msg: string;
  data: ITestimonial[];
}
