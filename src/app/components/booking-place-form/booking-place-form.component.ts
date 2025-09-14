import { ToastrService } from 'ngx-toastr';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IPlace } from '../../../Core/interfaces/iplace';
import { PlacesService } from '../../../Core/services/places.service';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VisitorPlacesCartService } from '../../../Core/services/visitor-places-cart.service';


@Component({
  selector: 'app-booking-place-form',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './booking-place-form.component.html',
  styleUrl: './booking-place-form.component.css'
})
export class BookingPlaceFormComponent {
  placeid!:number
  MaxBookingTicket!:number
  minBookingTicket!:number
  private _touristCartService = inject(VisitorPlacesCartService);
private _ActivatedRouter = inject(ActivatedRoute);
private _Router = inject(Router);
 place!:IPlace
 private _PlacesService = inject(PlacesService)
 private _toaster=inject(ToastrService)
 booking: FormGroup = new FormGroup({
  touristPlaceId:new FormControl('',Validators.required),
  date: new FormControl(null),
  ticketCount: new FormControl(null,[Validators.required, Validators.min(this.minBookingTicket), Validators.max(this.MaxBookingTicket)]),
   userId: new FormControl(localStorage.getItem('userId'), Validators.required)
 },this.validateTimes);
 /* custom validation */
    
  validateTimes(g: AbstractControl) {
    const datenow = new Date();
   
    const visitedvalue = g.get('date')?.value;

   
    if (!visitedvalue) {
        return { required: true };
    }

 
    const fromDate = new Date(visitedvalue);
    

    if (fromDate <= datenow) {
        return { fromAfterNow: true };
    }

    return null;
}
 /* custom validation */

ngOnInit(): void {
 this._ActivatedRouter.paramMap.subscribe({
   next: (parameters) => {
     const idParam = parameters.get('id');
     if (idParam) {
       const id = +idParam;
        this.placeid = id;
         this.booking.get('touristPlaceId')?.setValue(this.placeid);
       console.log(`Place ID: ${id}`);
        this._PlacesService.getPlaceById(id).subscribe({
          next: (data) => {
            console.log(data);
            this.place = data;
            this.MaxBookingTicket=this.place.maxNumberOfTicket;
            this.minBookingTicket=this.place.minNumberOfTicket;
            console.log("Max Bookind"+this.MaxBookingTicket)
          },
          error: (err) => {
            console.error('Error fetching place details:', err);
          }
        });

     }
   }
  }); 
}
onSubmit(){
  if (this.booking.valid) {
    console.log('Form Submitted!', this.booking.value);
    this._touristCartService.addPlaceToCart(this.booking.value).subscribe({
      next: (res) => {
       
        this._toaster.success('Place added to cart successfully');
        this._Router.navigate(['/cart']);
      }
      , error: (err) => {
        console.error('Error adding place to cart:', err);
            const message = ` Number of ticket is Must be in ${this.minBookingTicket} and ${this.MaxBookingTicket}!`;
        this._toaster.error(message);
      }
    });
  } else {
     this._toaster.error('Form is invalid');
  }
  
  
}
}
