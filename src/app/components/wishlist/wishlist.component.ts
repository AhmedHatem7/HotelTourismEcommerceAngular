import { Component, inject, OnInit } from '@angular/core';
import { WishlistServiceService } from '../../../Core/services/wishlist-service.service';
import { wishlist } from '../../../Core/interfaces/wishlist';
import { Router } from '@angular/router';
import { ProductsServiceService } from '../../../Core/services/products-service.service';
import { IProduct } from '../../../Core/interfaces/iproduct';

@Component({
  selector: 'app-wishlist',
  imports: [],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css'
})
export class WishlistComponent implements OnInit {
 private _wishlistService= inject(WishlistServiceService);
 private _Router= inject(Router);
   private _productService = inject(ProductsServiceService);
  wishlist: wishlist[] = [];
  isloagding:boolean=true;
  ngOnInit(){
 this._wishlistService.getWishlistItems().subscribe({
      next: (res) => {
        this.wishlist = res;
        this.isloagding=false;
        console.log(this.wishlist);
      },
      error: (err) => {
        console.error('Error fetching wishlist items:', err);
      }
    });
  }
getProductDetails(id: number): void {
  console.log("first")
    this._Router.navigate(['/productsDetails', id]);  
}

deleteIteminWishlist(id: number, event: Event): void {
  event.stopPropagation(); 
  this._wishlistService.deleteItemFromWishlist(id).subscribe({
    next: (res) => {
     
      this.wishlist = this.wishlist.filter(item => item.id !== id);

      
      this._productService.getProductById(id).subscribe({
        next: (product) => {
          product.inWishList = false;
          this._wishlistService.getWishlistItems().subscribe({
            next:(data)=>{
              this.wishlist=data;
            }
          });
        },
        error: (err) => {
          console.error('Error fetching product details:', err);
        }
      });
    },
    error: (err) => {
      console.error('Error deleting item from wishlist:', err);
    }
  }); 
}

deleteWithlist(){
  this._wishlistService.DeleteWithlist().subscribe({
    next: (res) => {
      this.wishlist = [];
      console.log('Wishlist cleared:', res);
    },
    error: (err) => {
      console.error('Error clearing wishlist:', err);
    }
  });
}


}

