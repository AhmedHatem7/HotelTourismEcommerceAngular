import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IHotel } from '../../../Core/interfaces/i-hotel';
import { HotelsService } from '../../../Core/services/hotels.service';

@Component({
  selector: 'app-hotels-details',
  imports: [],
  templateUrl: './hotels-details.component.html',
  styleUrls: ['./hotels-details.component.css']
  ,standalone: true
})
export class HotelsDetailsComponent implements OnInit {
  private _ActivatedRouter = inject(ActivatedRoute);
  private _Router = inject(Router);
  private _HotelsService = inject(HotelsService);

  id!: number;
  hotel!: IHotel;

  ngOnInit(): void {
    this._ActivatedRouter.paramMap.subscribe({
      next: (parameters) => {
        const idParam = parameters.get('id');
        if (idParam) {
          this.id = +idParam;
          this._HotelsService.getHotelById(this.id).subscribe((data) => {
            this.hotel = data;
            console.log(this.hotel);
          });
        }
      },
    });
  }
  gotoBookingForm(id:number){
    this._Router.navigate(['/RoomBooking', id]);
  }
}

