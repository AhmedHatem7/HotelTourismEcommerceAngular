import { Component } from '@angular/core';
import { NavbarComponent } from "../navbar/navbar.component";
import { RouterModule } from '@angular/router';
import { FooterComponent } from "../footer/footer.component";



@Component({
  selector: 'app-visitorlayout',
  imports: [NavbarComponent, FooterComponent,RouterModule],
  templateUrl: './visitorlayout.component.html',
  styleUrl: './visitorlayout.component.css'
})
export class VisitorlayoutComponent {

}
