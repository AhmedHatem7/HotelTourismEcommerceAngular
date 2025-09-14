import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-market-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './market-navbar.component.html',
  styleUrl: './market-navbar.component.css'
})
export class MarketNavbarComponent {
 private Router = inject(Router);
  sginout():void{
   
   
    localStorage.removeItem('token');
 this.Router.navigate(['/login'])

  }
}
