import { Product } from './../../../Core/interfaces/wishlist';
import { ProductCartServiceService } from './../../../Core/services/product-cart-service.service';
import { forkJoin } from 'rxjs';

import { Component, inject } from '@angular/core';
import { IRoomCartItems } from '../../../Core/interfaces/iroom-cart-items';
import { RoomBookingserviceService } from '../../../Core/services/room-bookingservice.service';
import { VisitorPlacesCartService } from '../../../Core/services/visitor-places-cart.service';
import { IplacesCartItems, TouristCartItem } from '../../../Core/interfaces/iplaces-cart-items';
import { IRoom } from '../../../Core/interfaces/iroom';
import { RoomservicesService } from '../../../Core/services/roomservices.service';
import { CommonModule } from '@angular/common';
import { IPlace } from '../../../Core/interfaces/iplace';
import { PlacesService } from '../../../Core/services/places.service';
import { ICartItemViewModel } from '../../../Core/interfaces/icart-item-view-model';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { IProductCart } from '../../../Core/interfaces/iproduct-cart';
import e from 'express';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
   
    RoomCartItems: IRoomCartItems[] = [];
  FullRoomCartItems: Array<{ cart: IRoomCartItems; room: IRoom }> = [];
   placescartItem!:IplacesCartItems[]
   ProductcartItem!:IProductCart[]
   Room!:IRoom
 FullPlacesCartItems: ICartItemViewModel[] = [];
 isloading=false
private _toaster=inject(ToastrService)
total=0;

private _PlacesService = inject(PlacesService); 
  private _RoomCartService = inject(RoomBookingserviceService);
  private _VisitorPlacesCartService = inject(VisitorPlacesCartService);
  private _RoomService = inject(RoomservicesService);
  private _Router = inject(Router);
  private _ProductCartService = inject(ProductCartServiceService);
  ngOnInit(): void {
   this.isloading=true
    /*load All  Data*/
   this.loadedDetails()
   /* places cart */
   /* room cart */
 
  }

  
   
   loadedDetails(){
     /* Rooms cart */
      this.total = 0;
     this.isloading=true;
     this._RoomCartService.getRoomCart().subscribe({
      next: (cartItems) => {
        this.RoomCartItems = cartItems;
        this._RoomCartService.setRoomCartItems(cartItems);

        cartItems.forEach((cartItem:IRoomCartItems) => {
          this.total+=cartItem.totalPrice;
          this._RoomService.getRoomById(cartItem.roomId).subscribe({
            next: (roomDetails) => {
              this.FullRoomCartItems.push({
                cart: cartItem,
                room: roomDetails
              });
           
             this.calculateTotal()
             this.isloading=false;
              console.log(`Full cart item:`, this.FullRoomCartItems);
            },
            error: (err) => {
              this._toaster.error(`Error fetching room ${cartItem.roomId}:`, err);
            }
          });
        });
        this.isloading=false;
      console.log(this.total,'   total')
      },
      error: (err) => {
        this.isloading=false;
        this._toaster.error('Error fetching cart items:');
      }
      
    });
  /* Rooms cart */


    /* places cart */
this._VisitorPlacesCartService.getPlacesCartItems().subscribe({
  next: (cartItems) => {
    cartItems.forEach((cartItem: TouristCartItem) => {
      this._PlacesService.getPlaceById(cartItem.touristplaceId).subscribe({
        next: (placeDetails:IPlace) => {
          this.FullPlacesCartItems.push({
            cart: cartItem,
            place: placeDetails
          });
         this.calculateTotal()
          console.log("Full Place Cart Item", this.FullPlacesCartItems);
          this.isloading=false
        },
        error: (err) => {
          console.error(`Error fetching place ${cartItem.touristplaceId}:`);
        }
      });
    });
  },
  error: (err) => {
    console.error('Error fetching places cart items:', err);
  }
});
/* places cart */
/* products cart */
  
this._ProductCartService.getCartItems().subscribe({
  next:(data)=>{
    this.ProductcartItem=data;
    console.log(this.ProductcartItem)
    this.isloading=false
    this.calculateTotal();
  },
   
  error:(err)=>{
    console.log(err)
    this.isloading=false
  }
  });





   }

   
   

/* clear item from Room card */
   removeFromCart(itemId: number) 
   {
this._RoomCartService.RemoveItemFromRoomCart(itemId).subscribe({
      next: (res) => {
         this._toaster.success('Item removed successfully:');
         this.FullRoomCartItems = [];
           this.FullPlacesCartItems=[]
         this.loadedDetails()
      
      }
    });
  }
  /* clear item from Room card */


  /* clear item from places card */
  clearItemFromVisitorPlacesCart(id:number){

    this._VisitorPlacesCartService.RemoveItemFromRoomCart(id).subscribe({
      next:(data)=>{
         this._toaster.success("Item Removed succsessfly")
        this.FullPlacesCartItems=[]
        this.FullRoomCartItems=[]
          this.loadedDetails()
      },error:(err)=>{
        console.log(err)
      }
    })
  }
  /* clear item from places card */


  /*clear Room Card*/
  clearRoomCart() {
    this._RoomCartService.RemoveRoomCart().subscribe({
      next: (res) => {
        this._toaster.success('Cart cleared successfully:');
        // Optionally, refresh the cart items after clearing
         this._RoomCartService.getRoomCart().subscribe({
          next: (data) => {
          this.FullPlacesCartItems=[]
          this.FullRoomCartItems=[]
          },
          error: (err) => {
            console.error('Error fetching updated cart items:', err);
          }
        });
      },
      error: (err) => {
         this._toaster.error('Error clearing cart:');
      }
    });
  }
 /*clear Room Card*/

  
  /*clear places Card*/
   
clearplacesCard(){
  this._VisitorPlacesCartService.RemoveRoomCart().subscribe({
    next:(data)=>{
      console.log(data)
      this.FullPlacesCartItems=[]
      this.FullRoomCartItems=[]
      
    }
    ,error:(err)=>{
      console.log(err)
    }
  })
}

   /*clear places Card*/
   clearcart() {
  forkJoin([
    this._VisitorPlacesCartService.RemoveRoomCart(),
    this._RoomCartService.RemoveRoomCart(),
    this._ProductCartService.clearproductCartItems()
  ]).subscribe({
    next: ([placesRes, roomsRes, productsRes]) => {
      console.log("All carts cleared:", { placesRes, roomsRes, productsRes });

      this.FullPlacesCartItems = [];
      this.FullRoomCartItems = [];
      this.RoomCartItems = [];
      this.ProductcartItem = [];
      this.total = 0;

      this._toaster.success("All carts cleared successfully");
      this.loadedDetails();
    },
    error: (err) => {
      console.error(err);
      this._toaster.error("Error while clearing carts");
    }
  });
}



/*calc Total*/
calculateTotal() {
  this.total = 0;

  // Rooms
  this.FullRoomCartItems.forEach((item) => {
    this.total += item.cart.totalPrice;
  });

  // Places
  this.FullPlacesCartItems.forEach((item) => {
    this.total += item.cart.totalPrice;
  });

  this.ProductcartItem.forEach((item)=>{
    this.total+=item.totalPrice;
  })
}
 navigatetoPay(){
    this._Router.navigate(['/pay'])
   }

 DeleteItemFromProductsCartItems(id:number){
  this._ProductCartService.clearItemFromProductsCart(id).subscribe({
    next:(data)=>{
      console.log(data);
      this._toaster.success("Item Deleted succssefully");
      this._ProductCartService.getCartItems().subscribe({
  next:(data)=>{
    this.ProductcartItem=data;
    console.log(this.ProductcartItem)
    this.isloading=false
    this.calculateTotal();
  },
   
  error:(err)=>{
    console.log(err)
    this.isloading=false
  }
  });

     
    },
    error:(err)=>{
      console.log(err)
       this._toaster.error(err.massege);
    }
  })
 }

clearProductsCart(){
  this._ProductCartService.clearproductCartItems().subscribe({
    next(value) {
        console.log(value)
    },error(err) {
        console.log(err)
    },
  })
}
removePlaceFromCart(id:number){

  this._VisitorPlacesCartService.deletePlaceFromCart(id).subscribe({
    next:(data)=>{
      console.log(data)
        this.FullPlacesCartItems=[]
      this.FullRoomCartItems=[]
      this.RoomCartItems=[]
      this._toaster.success("place deleted succsessfully")
       this.loadedDetails()
  
    },error:(err)=>{
      console.log(err)
         this._toaster.error(err.massege)
    }
  })
}


}











/*

*/