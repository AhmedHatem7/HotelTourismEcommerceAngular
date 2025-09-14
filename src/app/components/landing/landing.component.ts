
import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
@Component({
  selector: 'app-home',
  imports: [CarouselModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class LandingComponent {

 private _Router=inject(Router);

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    autoplay: true,
   autoplayTimeout: 2000, 
  autoplaySpeed: 600,    
  navSpeed: 600, 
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
    nav: false 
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
 gotoLogin(): void {
    this._Router.navigate(['/login']);
  }
}
