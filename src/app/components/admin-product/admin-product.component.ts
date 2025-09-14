import { ChangeDetectorRef, Component, HostListener, inject } from '@angular/core';
import { ProductsComponent } from "../products/products.component";
import { wishlist } from '../../../Core/interfaces/wishlist';
import { IProduct } from '../../../Core/interfaces/iproduct';
import { WishlistServiceService } from '../../../Core/services/wishlist-service.service';
import { ProductsServiceService } from '../../../Core/services/products-service.service';

import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule, ɵInternalFormsSharedModule } from "@angular/forms";

@Component({
  selector: 'app-admin-product',
  imports: [CarouselModule, CommonModule, ɵInternalFormsSharedModule,FormsModule],
  templateUrl: './admin-product.component.html',
  styleUrl: './admin-product.component.css'
})
export class AdminProductComponent {

  products:IProduct[] = [];
 
  private _ProductsService= inject(ProductsServiceService);
  isLoading: boolean = true;
 isScrolled: boolean = false;
  searchText: string = '';
  filteredProducts: any[] = [];
   constructor(private _changeDetectorRef: ChangeDetectorRef) {
     
  }
  private readonly _Router=  inject(Router)
  ngOnInit(): void {
   
   
    this._ProductsService.getProducts().subscribe({
      next: (res) => {
        console.log(res);
        this.products = res;
        this.filteredProducts=this.products
        this. isLoading = false;
       
   
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      }
    });

  }
 search(){
   console.log(this.searchText)
     const text = this.searchText.toLowerCase();

  this.filteredProducts = this.products.filter(item => {
    return (
      item.name.toLowerCase().includes(text) ||
      item.categoryName.toLowerCase().includes(text) ||
      item.price.toString().includes(text)
    );
  });
  console.log(this.filteredProducts)
 }
 Rest(){
  this.searchText=''
  this.filteredProducts=this.products
 }

customOptions2: OwlOptions = {
  loop: true,
  mouseDrag: true,
  touchDrag: true,
  pullDrag: true,
  dots: true,
  autoplay: true,
  autoplayTimeout: 3000,
  autoplaySpeed: 800,    
  navSpeed: 800,
  navText: ['', ''],
  responsive: {
    0: { items: 1 },
    400: { items: 1 },
    740: { items: 1 },
    940: { items: 1 }
  },
  nav: false 
};
 @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 100; 
   }
scrollup(){

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}
getProductDetails(id: number): void {
    this._Router.navigate(['/productsDetails', id]);  
}



 
  


}
