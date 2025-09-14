import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  standalone:true
})
export class NavbarComponent {
  private Router = inject(Router);
  sginout():void{
   
   
    localStorage.removeItem('token');
 this.Router.navigate(['/login'])

  }
}
