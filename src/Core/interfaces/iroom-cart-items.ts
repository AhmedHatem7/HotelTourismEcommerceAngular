export interface IRoomCartItems  {
  id: number;
  cartId: number;
  roomId: number;
  room: Room;
  cheakIn: string; // أو Date لو بتحولها
  cheakOut: string; // أو Date
  night: number;
  totalPrice: number;
}

export interface Room {
  id: number;
  roomNumber: number;
  description: string;
  numberOfBeds: number;
  type: string;
  status: string;
  pricePerHours: number;
  hotelId: number;
  images: any[]; // عدل النوع حسب الحاجة، مثلاً: Image[]
  bookingRooms: any[]; // نفس الكلام هنا
}
