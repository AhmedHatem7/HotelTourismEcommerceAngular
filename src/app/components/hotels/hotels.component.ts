import { Component, inject, OnInit } from '@angular/core';
import { HotelsService } from '../../../Core/services/hotels.service';
import { IHotel } from '../../../Core/interfaces/i-hotel';

import {  CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Router } from '@angular/router';
@Component({
  selector: 'app-hotels',
  imports: [CarouselModule],
  templateUrl: './hotels.component.html',
  styleUrl: './hotels.component.css',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HotelsComponent implements OnInit {

  Hotels!:IHotel[] 


private _hotelServices =inject(HotelsService);
private _Router =inject(Router);
constructor() {}
ngOnInit(): void {
  this._hotelServices.getHotels().subscribe({
    next: (res) => {
      console.log(res);
      this.Hotels = res;
      console.log("---------------------------------------")
      console.log(this.Hotels);
    },
    error: (err) => {
      console.error(err);
    }
  })
  
}


customOptions2: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    autoplay: true,
   autoplayTimeout: 4000, 
  autoplaySpeed: 800,    
  navSpeed: 800, 
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: true 
  }
 
  hotelDetails(id:number){
this._Router.navigate(['/hotels', id]);
  }
 
}