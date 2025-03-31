import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { CommonService } from 'src/app/services/common.service';
import { Subject  } from 'rxjs';
import { debounceTime, startWith } from 'rxjs/operators';

import { appApi } from 'src/app/shared/app.constants';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  private cartUpdateSubject = new Subject<void>();

  breadcumbData=[
    {'title':'Home','route':'/'},
    {'title':'Cart','route':''},
  ];
  cartData:any;
  cartCalculation:any;

  constructor(public common:CommonService,private auth:AuthService,private route:Router){}

  ngOnInit(): void {
    this.cartUpdateSubject.pipe(
      startWith(0),  // Ensures getCartData() runs immediately on page load
      debounceTime(1000)
    ).subscribe(() => {
      this.common.updateAuthUserCart();
      this.getCartData();
    });
  }

  updateCartData(sku_id:any,quantity:any,stock:any,type:any=''){
    if(type != ''){
      quantity = type == 'add'?parseInt(quantity)+1:parseInt(quantity)-1;
    }
    if(stock>quantity){
      this.common.addToCart(sku_id,quantity);
      this.cartUpdateSubject.next();
    }else{
      this.common.errorMesssage('Enter quantity is more than available quantity.')
    }
  }

  removeFromCart(sku_id:any){
    this.common.removeFromCart(sku_id);
    if(this.auth.isAuthenticated()){
      this.common.delete_request(this.common.createUrl(appApi.cartAuth+'/'+sku_id)).subscribe();
    }
    this.cartUpdateSubject.next();
  }

  getCartData(){
    if(this.auth.isAuthenticated()){
      let cart = this.common.getCart();
      console.log('cart',cart);
      if(cart.length>0){
        this.common.get_request(this.common.createUrl(appApi.cartAuth)).subscribe((resp:any)=>{
          if (resp.status == true) {
            // this.common.successMesssage('Cart details updated.');
            this.cartData = resp.data;
            this.cartCalculation = resp.calculation;
          }
          else {
            this.common.errorMesssage(resp.message);
          }
        },
        (err: any) => {
        },
        ()=>{});
      }else{
        this.cartData = undefined;
        this.common.errorMesssage('Cart is empty, shop now!');
      }
    }else{
      let cart = this.common.getCart();
      if(cart.length>0){
        this.common.post_request(this.common.createUrl(appApi.cartUnauth),cart).subscribe((resp:any)=>{
          if (resp.status == true) {
            this.common.successMesssage('Cart details updated.');
            this.cartData = resp.data;
            this.cartCalculation = resp.calculation;
          }
          else {
            this.common.errorMesssage(resp.message);
          }
        },
        (err: any) => {
        },
        ()=>{});
      }else{
        this.cartData = undefined;
        this.common.errorMesssage('Cart is empty, shop now!');
      }
    }
  }

  checkIsValid(){
    if(this.auth.isAuthenticated()){
      let cart = this.common.getCart();
      if(cart.length>0){
        this.common.post_request(this.common.createUrl(appApi.cartAuth),cart).subscribe((resp:any)=>{
          if(resp.status){
            this.common.mergeCartAndStore(resp.data.data);
            if(resp.data.isValid){
              this.route.navigate(['/checkout']);
            }else{
              this.cartUpdateSubject.next();
              this.common.errorMesssage(resp.message);
            }
          }else{
            this.common.errorMesssage(resp.message);
          }
        });
      }else{
        this.cartData = undefined;
        this.common.errorMesssage('Cart is empty, shop now!');
      }
    }else{
      this.common.errorMesssage('Please login to continue.');
    }
  }
}
