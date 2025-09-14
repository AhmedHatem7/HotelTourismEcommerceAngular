import { routes } from './../../app.routes';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../../Core/services/login.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private  _loginService=inject(LoginService)
  private _Router=inject(Router)
  private _toaster=inject(ToastrService)
loginForm:FormGroup=new FormGroup({
  email:new FormControl(null),
  password:new FormControl(null,[Validators.required,Validators.minLength(8),Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_]).{8,}$')
])
})
log(){

this._loginService.login(this.loginForm.value).subscribe({
  next:(res)=>{
    localStorage.setItem('token',res.token)
    localStorage.setItem('userId',res.userId)
    localStorage.setItem('role',res.roles[0])
    if(res.roles[0]=='user'){
 this._Router.navigate(['/home'])
    }
  else if (res.roles[0].toLowerCase() === 'marketadmin') {
    console.log("LogForRole", res.roles[0])
  this._Router.navigate(['/Admin/Adminproducts'])
}

console.log(res.roles[0])
 this._toaster.success("Welcome in Hotelier")
  },
  error:(err)=>{
     this._toaster.error('invalid Email or password ')
    console.log(err)
  }
})
}
}
