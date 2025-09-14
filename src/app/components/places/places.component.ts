import { Router } from '@angular/router';
import { IPlace } from '../../../Core/interfaces/iplace';
import { PlacesService } from './../../../Core/services/places.service';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-places',
  imports: [],
  templateUrl: './places.component.html',
  styleUrl: './places.component.css'
})

export class PlacesComponent {
  places!:IPlace[]
   private readonly _PlacesService=  inject(PlacesService)
   private readonly _Router=  inject(Router)
   ngOnInit(): void {
    this._PlacesService.getPlaces().subscribe({
      next:(data)=>{
        this.places = data;
        console.log("Max Ticket")
        console.log(this.places.forEach((item:IPlace)=>{
          item.maxNumberOfTicket;
          item.minNumberOfTicket
        }))
        console.log(this.places);
      },
      error:(err)=>{
        console.error('Error fetching places:', err);
      }
    } ) 

  }
  goToPlaceDetails(id: number): void {
   this._Router.navigate(['/places', id]);
   
  }
}
