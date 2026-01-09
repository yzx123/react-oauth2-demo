export type Product = {
  id: string;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string | string[];
  categoryId?: number | string;
  createTime: string;
  updateTime?: string;
};
