export interface ProductImage {
  imageUrl: string;
  name: string;
  description: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  quantityInStock: number;
  images: ProductImage[];
  categoryName: string;
}

export interface wishlist {
  id: number;
  productId: number;
  product: Product;
}
