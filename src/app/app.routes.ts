
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { HotelsComponent } from './components/hotels/hotels.component';
import { HotelsDetailsComponent } from './components/hotels-details/hotels-details.component';
import { PlacesComponent } from './components/places/places.component';
import { PlacesDetailsComponent } from './components/places-details/places-details.component';
import { LoginComponent } from './components/login/login.component';
import { CartComponent } from './components/cart/cart.component';
import { LandingComponent } from './components/landing/landing.component';
import { VisitorlayoutComponent } from './components/visitorlayout/visitorlayout.component';
import { BookingRoomFormComponent } from './components/booking-room-form/booking-room-form.component';
import { BookingPlaceFormComponent } from './components/booking-place-form/booking-place-form.component';
import { PaymentComponent } from './components/payment/payment.component';
import { ProductCategoriesComponent } from './components/product-categories/product-categories.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { WishlistComponent } from './components/wishlist/wishlist.component';
import { ProductsComponent } from './components/products/products.component';

import { AdminProductComponent } from './components/admin-product/admin-product.component';

import { MarketAdminLayoutComponent } from './components/market-admin-layout/market-admin-layout.component';
import { AddNewProductComponent } from './components/add-new-product/add-new-product.component';

export const routes: Routes = [
    {path: '', redirectTo: 'landing', pathMatch: 'full',title: 'Home'},
    {path :'landing',component:LandingComponent,pathMatch:'full', title: 'Home'},
      {path :'login',component:LoginComponent,pathMatch:'full', title: 'Login'}
      , 
     {
  path: '',
  component: VisitorlayoutComponent,
  children: [
    { path: 'home', component: HomeComponent, title: 'Home' },
    { path: 'hotels', component: HotelsComponent, title: 'Hotels' },
    { path: 'hotels/:id', component: HotelsDetailsComponent, title: 'Details' },
    { path: 'places', component: PlacesComponent, title: 'Tourist places' },
    { path: 'places/:id', component: PlacesDetailsComponent, title: 'Details' },
    { path: 'cart', component: CartComponent, title: 'Cart' },
    { path: 'RoomBooking/:id', component: BookingRoomFormComponent, title: 'Booking' },
    { path: 'PlaceBooking/:id', component: BookingPlaceFormComponent, title: 'Booking' },
    { path: 'products', component: ProductCategoriesComponent, title: 'products' },
    { path: 'products/:id', component: ProductsComponent, title: 'products' },
    { path: 'wishList', component: WishlistComponent, title: 'wishList' },
    { path: 'productsDetails/:id', component: ProductDetailsComponent, title: 'product' },
    { path: 'pay', component: PaymentComponent, title: 'payment' },
   
    
  ]
}
,
    {
  path: 'Admin',
  component: MarketAdminLayoutComponent,
  children: [
       { path: 'home', component: HomeComponent, title: 'Home' },
    { path: 'Adminproducts', component: AdminProductComponent, title: 'Home' },
    { path: 'New', component: AddNewProductComponent, title: 'Home' },

  
  ]
},
       
{ path: '**', redirectTo: 'home', pathMatch: 'full', title: 'Not Found' }
   


];
