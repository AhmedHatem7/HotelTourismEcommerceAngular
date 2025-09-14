import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductsServiceService } from '../../../Core/services/products-service.service';

@Component({
  selector: 'app-add-new-product',
  imports: [ReactiveFormsModule],
  templateUrl: './add-new-product.component.html',
  styleUrl: './add-new-product.component.css'
})
export class AddNewProductComponent {

  ngOnInit(): void {
    this._ProductService.getAllProductsByCategory().subscribe({
      next:(data)=>{
        console.log(data)
        this.AllCategories=data
      }
    })
  }
  AllCategories!:[]
  private _ProductService=inject(ProductsServiceService)
   AddNewProduct: FormGroup = new FormGroup({
  Name:new FormControl('',Validators.required),
  Description:new FormControl('',Validators.required),
  Price:new FormControl('',[Validators.required,Validators.min(1)]),
  QuantityInStock:new FormControl('',[Validators.required,Validators.min(1)]),
  CategoryId:new FormControl('',Validators.required),
  Images: new FormControl(null),
  
 });
  onFilesSelected(event: any) {
  const files: FileList = event.target.files;

  for (let i = 0; i < files.length; i++) {
    console.log(files[i]); 
  }
 



}

}
