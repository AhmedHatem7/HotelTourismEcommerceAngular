import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { error } from 'console';
import { ProductsServiceService } from '../../../Core/services/products-service.service';
import { IProduct } from '../../../Core/interfaces/iproduct';
import { ProductCartServiceService } from '../../../Core/services/product-cart-service.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  products!:IProduct[];
   selectedQuantity: number = 1;
    private _ProductCartServiceService = inject(ProductCartServiceService);
  isLoading:boolean=true;
    private _ActivatedRouter = inject(ActivatedRoute);
    private _ProductsServiceService = inject(ProductsServiceService);
    private _ToastrService = inject(ToastrService);
ngOnInit(): void {
 
    this._ActivatedRouter.paramMap.subscribe({
      next: (parameters) => {
        const idParam = parameters.get('id');
         console.log(`Category ID: ${idParam}`);
        if (idParam)
         {
          const id = +idParam;
          this._ProductsServiceService.getProductsByCategoryId(id).subscribe({
            next: (data) => {
              console.log(data);
              this.products = data;
              this.isLoading = false;
            },
            error: (err) => {
              console.error('Error fetching products by category ID:', err);
            }
          });
         
        }
      }
         ,
         error:(err) => {
              console.error('Error fetching product details:', err);
            }
   });
    
           

}


increaseQuantity(product:IProduct): void {
  if (this.selectedQuantity < product.quantityInStock) {
      this.selectedQuantity++;
  }

}

decreaseQuantity(): void {
  if (this.selectedQuantity > 1) {
    this.selectedQuantity--;
  }
}
AddItemTocart(product:IProduct): void {
this._ProductCartServiceService.addToCart(product.id, this.selectedQuantity).subscribe({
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
