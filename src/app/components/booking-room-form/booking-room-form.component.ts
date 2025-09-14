import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RoomBookingserviceService } from '../../../Core/services/room-bookingservice.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-booking-room-form',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './booking-room-form.component.html',
  styleUrl: './booking-room-form.component.css'
})
export class BookingRoomFormComponent {
    private _ActivatedRouter = inject(ActivatedRoute);
    private _Router=inject(Router)
    private _toastr=inject(ToastrService)
    private _bookingService = inject(RoomBookingserviceService);
    roomId!: number;
    booking:FormGroup=new FormGroup({
     roomId: new FormControl(''),
   checkIn: new FormControl(''),
     checkOut: new FormControl(''),

    },this.validateTimes);
     validateTimes(g: AbstractControl) {
    const datenow = new Date();
    const fromValue = g.get('checkIn')?.value;
    const toValue = g.get('checkOut')?.value;

   
    if (!fromValue || !toValue) {
        return { required: true };
    }

 
    const fromDate = new Date(fromValue);
    const toDate = new Date(toValue);

    if (fromDate <= datenow) {
        return { fromBeforeNow: true };
    }

    if (toDate <= datenow) {
        return { toBeforeNow: true };
    }

    if (toDate < fromDate) {
        return { toBeforeFrom: true };
    }

    return null;
}
    ngOnInit(): void {
        this._ActivatedRouter.paramMap.subscribe({
            next: (parameters) => {
                const idParam = parameters.get('id');
                if (idParam) {
                    const id = +idParam;
                    this.roomId = id;
                    console.log(`Room ID: ${id}`);
                    this.booking.get('roomId')?.setValue(id);
                }
            },
        });
    }

 onSubmit() 
 {
  if (this.booking.invalid) 
    {
    console.log('Form is invalid');
    alert('Please fill in all required fields correctly.');
    this._toastr.error("'Please fill in all required fields correctly.'")
   }
   else{
   console.log(this.booking.value);
this._bookingService.addRoomToCart(this.booking.value).subscribe({
    next: (res) => {
      console.log('Booking successful:');
      this._toastr.success('Booking successful');
      this._Router.navigate(['/cart'])
    },
    error: (err) => {
      console.error('Error during booking:', err);
    this._toastr.error('Error during booking:')
    }
  });
   }
  
  }
 }

  
 


