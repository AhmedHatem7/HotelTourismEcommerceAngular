import { ProductCartServiceService } from './../../../Core/services/product-cart-service.service';
import { IRoomCartItems } from './../../../Core/interfaces/iroom-cart-items';
import { Component, inject, OnInit } from '@angular/core';
import { RoomBookingserviceService } from '../../../Core/services/room-bookingservice.service';
import { RoomservicesService } from '../../../Core/services/roomservices.service';
import { VisitorPlacesCartService } from '../../../Core/services/visitor-places-cart.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { forkJoin } from 'rxjs';
import { error } from 'node:console';
import { IProductCart } from '../../../Core/interfaces/iproduct-cart';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {

  sharedCartItems: IRoomCartItems[] = [];
  showSuccessModal: boolean = false;
successMessage: string = '';
ProductcartItem!:IProductCart[]

  private _RoomBookingserviceS = inject(RoomBookingserviceService);
  private _VisitorPlacesCartService = inject(VisitorPlacesCartService);
  private _Roomservice = inject(RoomservicesService);
  private _router = inject(Router);
  private _tosterService = inject(ToastrService);
  private _ProductCartService = inject(ProductCartServiceService);

  ngOnInit(): void {
    this._RoomBookingserviceS.roomCartItems$.subscribe((items) => {
      this.sharedCartItems = items;
     
    });

    this._ProductCartService.getCartItems().subscribe({
  next:(data)=>{
    this.ProductcartItem=data;
    console.log(this.ProductcartItem)
   
    
  },
   
  error:(err)=>{
    console.log(err)
    
  }
  });
  }

  pay() {
     const invalidItem = this.ProductcartItem.find(
    (element) => element.productQuantity > element.quantityInStock
  );

  if (invalidItem) {
    this._tosterService.error(`The requested quantity for ${invalidItem.productName} exceeds stock!`);
    return;
  }
    console.log("Shared Data:", this.sharedCartItems);

   
   
  
    if (this.sharedCartItems.length === 0) {
      this._tosterService.warning('Cart is empty!');
      return;
    }

    
    const changeStatusRequests = this.sharedCartItems.map(item =>
      this._Roomservice.changeRoomStatus(item.roomId)
    );
        

  
    forkJoin(changeStatusRequests).subscribe({
      
      next: () => {
        debugger;
        this._RoomBookingserviceS.RemoveRoomCart().subscribe({
          next: () => {
            this._VisitorPlacesCartService.RemoveRoomCart().subscribe({
              next: () => {
             
  this._ProductCartService.clearproductCartItems().subscribe({
    next(value) {
        console.log(value)
    },error(err) {
        console.log(err)
    },
  })

                  this.successMessage = 'Your booking is successful!';
              this.showSuccessModal = true;
                setTimeout(() => {
                  
                this.showSuccessModal = false;
                this._router.navigate(['/cart']);
              }, 2000);
             
                this._tosterService.success('Your payment is completed successfully');
              },
              error: () => {
                this._tosterService.error('Error removing visitor cart');
              }
            });
          },
          error: () => {
            this._tosterService.error('Error removing room cart');
          }
        });
      },
      error: (err) => {
        console.error('Error changing room status', err);
        this._tosterService.error('Error changing room status');
      }
    });
  }
//    change(){
//     console.log("items")
// console.log(this.sharedCartItems)
//    this._Roomservice.changeRoomStatus(10).subscribe({
//     next:(data)=>{
//       console.log(data)
//       this._tosterService.success("payment succsess")
//     },error:(err)=>{
//       console.log(err)
//        this._tosterService.error("payment failed")
//     }
//    })
//    }

}


