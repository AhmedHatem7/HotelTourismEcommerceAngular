import { IPlace } from "./iplace";
import { TouristCartItem } from "./iplaces-cart-items";

export interface ICartItemViewModel {
     cart: TouristCartItem;
  place: IPlace;
}
