import { IPlace } from "./iplace";

export interface IplacesCartItems {
  id: number;
  name: string;
  description: string;
  phone: string;
  city: string;
  address: string;
  latitude: number;
  longitude: number;
  ticketPrice: number;
  categoryId: number;
  category: any; 
  MaxNumberOfTicket:number;
  minNumberOfTicket:number;
  images: string[];
}

export interface TouristCartItem {
  id: number;
  touristCartId: number;
  touristplaceId: number;
  touristplace: IPlace;
  visitDate: string;
  ticketCount: number;
  unitPrice: number;
  totalPrice: number;
    MaxNumberOfTicket:number;
     minNumberOfTicket:number;

}
