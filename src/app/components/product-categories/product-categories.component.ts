import { wishlist } from './../../../Core/interfaces/wishlist';
import { Component, CUSTOM_ELEMENTS_SCHEMA, HostListener, inject } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { WishlistServiceService } from '../../../Core/services/wishlist-service.service';
import { ProductsServiceService } from '../../../Core/services/products-service.service';
import { IProduct } from '../../../Core/interfaces/iproduct';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-product-categories',
  imports: [CarouselModule,CommonModule],
  templateUrl: './product-categories.component.html',
  styleUrl: './product-categories.component.css',
   standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProductCategoriesComponent {
  wishlist: wishlist[] = [];
  products:IProduct[] = [];
  private _wishlistService= inject(WishlistServiceService);
  private _ProductsService= inject(ProductsServiceService);
  isLoading: boolean = true;
   
 isScrolled: boolean = false;
  phonesAndTablets: IProduct[] = [];
  fashion: IProduct[] = [];
  HealthAndBeauty: IProduct[] = [];
  HomeAndFurniture: IProduct[] = [];
  TelevisionsAudio: IProduct[] = [];
  BabyProducts: IProduct[] = [];
  Computing: IProduct[] = [];
  Supermarket: IProduct[] = [];
  Othercategories: IProduct[] = [];
  lowQuantity: IProduct[] = [];
   constructor(private _changeDetectorRef: ChangeDetectorRef) {
     
  }
  private readonly _Router=  inject(Router)
  ngOnInit(): void {
    
    this._wishlistService.getWishlistItems().subscribe({
      next: (res) => {
        this.wishlist = res;
       this. isLoading = false;
        console.log(this.wishlist);
      },
      error: (err) => {
        console.error('Error fetching wishlist items:', err);
      }
    });
   
    this._ProductsService.getProducts().subscribe({
      next: (res) => {
        console.log(res);
        this.products = res;
        this. isLoading = false;
         this.fashion = this.products
    .filter(p => p.categoryName === 'Fashion')
    .slice(0, 5);
    console.log(this.phonesAndTablets);
    // ----------------------------
     this.phonesAndTablets = this.products
    .filter(p => p.categoryName === 'Phones & Tablets')
    .slice(0, 5);
    console.log(this.phonesAndTablets);
    // ----------------------------
     this.HealthAndBeauty = this.products
    .filter(p => p.categoryName === 'Health & Beauty')
    .slice(0, 5);
    console.log(this.phonesAndTablets);
    // ----------------------------
     this.HomeAndFurniture = this.products
    .filter(p => p.categoryName === 'Home & Furniture')
    .slice(0, 5);
    console.log(this.phonesAndTablets);
    // ----------------------------
     this.TelevisionsAudio = this.products
    .filter(p => p.categoryName === 'Televisions & Audio')
    .slice(0, 5);
    console.log(this.phonesAndTablets);
    // ----------------------------
     this.BabyProducts = this.products
    .filter(p => p.categoryName === 'Baby Products')
    .slice(0, 5);
    console.log(this.phonesAndTablets);
    // ----------------------------
     this.Computing = this.products
    .filter(p => p.categoryName === 'Computing')
    .slice(0, 5);
    console.log(this.phonesAndTablets);
    // ----------------------------
     this.Supermarket = this.products
    .filter(p => p.categoryName === 'Supermarket')
    .slice(0, 5);
    console.log(this.phonesAndTablets);
    // ----------------------------
     this.Othercategories = this.products
    .filter(p => p.categoryName === 'Other categories')
    .slice(0, 5);
    console.log(this.phonesAndTablets);
    // ----------------------------
     this.lowQuantity = this.products
    .filter(p => p.quantityInStock <=6)
    
    console.log("------------------------------------");
    console.log(this.lowQuantity);
    // ----------------------------
    // ----------------------------
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      }
    });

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


 AddTowishList(itemId: number,event: Event): void {
  event.stopPropagation(); 
    this._wishlistService.AdditemToWishlist(itemId).subscribe({
      next: (res) => {
        console.log('Item added to wishlist:', res);
       this._ProductsService.getProductById(itemId).subscribe({
          next: (product) => {
            console.log('Product details:', product);
           
            
           this.products.find(p => p.id === itemId)!.inWishList = true;
       this._wishlistService.getWishlistItems().subscribe({
            next:(data)=>{
              this.wishlist=data;
            }
          });
          }

         , error: (err) => {
            console.error('Error fetching product details:', err);
          }
        }); 
    
      },
      error: (err) => {
        console.error('Error adding item to wishlist:', err);
        
      }
    });

  }

  deleteIteminWishlist(id: number, event: Event,item:IProduct): void {
    event.stopPropagation(); 
    this._wishlistService.deleteItemFromWishlist(id).subscribe({
      next: (res) => {
       
     this._ProductsService.getProductById(item.id).subscribe({
          next: (product) => {
          
           
            
           this.products.find(p => p.id === id)!.inWishList = false;
         this._wishlistService.getWishlistItems().subscribe({
            next:(data)=>{
              this.wishlist=data;
            }
          });
          }

         , error: (err) => {
            console.error('Error fetching product details:', err);
          }
        }); 
       


    
      },
      error: (err) => {
        console.error('Error deleting item from wishlist:', err);
      }
    }); 

  }

  navigateToAllProductsByCategoryId(id: number): void {
    this._Router.navigate(['/products', id]);
  }
  navigateTowishlist(): void {
    this._Router.navigate(['/wishList']);
  }


}
