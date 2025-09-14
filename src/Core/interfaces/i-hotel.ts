export interface IHotel  {
  id: number;
  name: string;
  description: string;
  phone: string;
  status: string;
  city: string;
  address: string;
  latitude: string;
  longitude: string;
  hotelImages: string[];
  hotelRooms: HotelRoom[];
}

export interface HotelRoom {
  id: number;
  description: string;
  type: string;
  status: string;
  pricePerNight: number;
  hotelname: string;
  roomNumber: number;
  numberOfBeds: number;
  roomImages: string[];
}
