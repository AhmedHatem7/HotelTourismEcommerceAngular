export interface ProductImage {
  imageUrl: string;
  name: string;
  description: string;
}

export interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  quantityInStock: number;
  images: ProductImage[];
  categoryName: string;
  inWishList: boolean;
}
