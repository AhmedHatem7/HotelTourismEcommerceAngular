import { Product } from './../../../Core/interfaces/wishlist';
import { Component, inject } from '@angular/core';
import { IProduct } from '../../../Core/interfaces/iproduct';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsServiceService } from '../../../Core/services/products-service.service';
import { WishlistServiceService } from '../../../Core/services/wishlist-service.service';
import { wishlist } from '../../../Core/interfaces/wishlist';
import { ProductCartServiceService } from '../../../Core/services/product-cart-service.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {
  product!:IProduct

   wishlist: wishlist[] = [];
   ProductsByCategory!: IProduct[];
   selectedQuantity: number = 1;
  private _ActivatedRouter = inject(ActivatedRoute);
  private _ProductCartServiceService = inject(ProductCartServiceService);
  private readonly _Router=  inject(Router)
  private readonly _ToastrService=  inject(ToastrService)
  private _productService = inject(ProductsServiceService);
  activeImageUrl: string="";
  isLoading: boolean = true;
  private _wishlistService= inject(WishlistServiceService);

  ngOnInit(): void {
    this._wishlistService.getWishlistItems().subscribe({
      next: (res) => {
        this.wishlist = res;
        this.isLoading = false;
       // console.log(this.wishlist);
      },
      error: (err) => {
     //   console.error('Error fetching wishlist items:', err);
      }
    });

  
    // this._productService.getProductsByCategoryName('Fashion').subscribe({
    //   next: (res) => {
    //     console.log(res);
     
    //     console.log(res);
    
    //   },
    //   error: (err) => {
    //     console.error('Error fetching products by category:', err);
    //   }
    // });

    this._ActivatedRouter.paramMap.subscribe({
      next: (parameters) => {
        const idParam = parameters.get('id');
        if (idParam) {
          const id = +idParam;
         // console.log(`Product ID: ${id}`);
          this._productService.getProductById(id).subscribe({
            next: (data) => {
              console.log(data);
              this.product = data;
              this.isLoading = false;
                this._productService.getProductsByCategoryName(data.categoryName).subscribe({
      next: (res) => {
       // console.log(res);
        console.log("first")
        console.log(res)
        this.ProductsByCategory = res;
        this.isLoading= false;
        console.log(this.ProductsByCategory);
      
      },
      error: (err) => {
        console.error('Error fetching products by category:', err);
      }
    });
            },
            error: (err) => {
              console.error('Error fetching product details:', err);
            }
          });
        
          // });
        }
      }
    });
  }

   activeImage(imageUrl:string):void{
     this.activeImageUrl = imageUrl;
   }
getProductDetails(id: number): void {
    this._Router.navigate(['/productsDetails', id]); 
     this.activeImageUrl = ""; 
}
  navigateToAllProductsByCategoryId(id: number): void {
    this._Router.navigate(['/products', id]);
  }
   navigateTowishlist(): void {
    this._Router.navigate(['/wishList']);
  }


 AddTowishList(itemId: number,event: Event): void {
  event.stopPropagation(); 
    this._wishlistService.AdditemToWishlist(itemId).subscribe({
      next: (res) => {
        console.log('Item added to wishlist:', res);
       this._productService.getProductById(itemId).subscribe({
          next: (product) => {
            console.log('Product details:', product);
           
            
           this.product.inWishList = true;
   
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
       
     this._productService.getProductById(item.id).subscribe({
          next: (product) => {
          
           
            
           this.product.inWishList = false;
   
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
increaseQuantity(): void {
  if (this.selectedQuantity < this.product.quantityInStock) {
      this.selectedQuantity++;
  }

}

decreaseQuantity(): void {
  if (this.selectedQuantity > 1) {
    this.selectedQuantity--;
  }
}
AddItemTocart(): void {
this._ProductCartServiceService.addToCart(this.product.id, this.selectedQuantity).subscribe({
  next: (res) => {
    console.log('Product added to cart:', res);
    this._ToastrService.success('Product added to cart successfully!', 'Success');
    
  },
  error: (err) => {
    console.error('Error adding product to cart:', err);
    this._ToastrService.error('Error Now you over than quantity in stock:');
  } });
}


}
