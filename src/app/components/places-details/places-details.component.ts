import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PlacesService } from '../../../Core/services/places.service';
import { IPlace } from '../../../Core/interfaces/iplace';

@Component({
  selector: 'app-places-details',
  imports: [],
  templateUrl: './places-details.component.html',
  styleUrl: './places-details.component.css'
})
export class PlacesDetailsComponent {
  place!:IPlace
private _ActivatedRouter = inject(ActivatedRoute);
private _PlacesService = inject(PlacesService)
 private _Router = inject(Router);
ngOnInit(): void {
 this._ActivatedRouter.paramMap.subscribe({
   next: (parameters) => {
     const idParam = parameters.get('id');
     if (idParam) {
       const id = +idParam;
       console.log(`Place ID: ${id}`);
        this._PlacesService.getPlaceById(id).subscribe({
          next: (data) => {
            console.log(data);
            this.place = data;
          },
          error: (err) => {
            console.error('Error fetching place details:', err);
          }
        });

     }
   }
  }); 
}
gotoBookingForm(id:number){
    this._Router.navigate(['/PlaceBooking', id]);
  }
}
