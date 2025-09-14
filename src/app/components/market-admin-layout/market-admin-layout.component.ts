import { Component } from '@angular/core';

import { RouterModule } from "@angular/router";
import { FooterComponent } from "../footer/footer.component";
import { MarketNavbarComponent } from "../market-navbar/market-navbar.component";

/*MarketAdminNavbarComponent */
@Component({
  selector: 'app-market-admin-layout',
  imports: [RouterModule, FooterComponent, MarketNavbarComponent],
  templateUrl: './market-admin-layout.component.html',
  styleUrl: './market-admin-layout.component.css'
})
export class MarketAdminLayoutComponent {

}
