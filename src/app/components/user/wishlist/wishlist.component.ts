import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';
import { appApi } from 'src/app/shared/app.constants';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent implements OnInit {
  wishlistData:any;
  breadcumbData=[
    {'title':'Home','route':'/'},
    {'title':'Wishlist','route':''},
  ];

  constructor(private common:CommonService,private router:Router){}

  ngOnInit(): void {
    this.getWishlistData();
  }

  getWishlistData(){
    this.wishlistData=undefined;
    this.common.get_request(this.common.createUrl(appApi.wishlist)).subscribe((resp:any)=>{
      if (resp.status == true) {
        this.wishlistData = resp.data;
      }
      else {
        this.common.errorMesssage(resp.message);
      }
    },
    (err: any) => {
      // this.router.navigate(['/']);
    },
    ()=>{});
  }

  add_to_cart(sku_id:any){
    this.common.updateAuthUserCart([{sku_id:sku_id,quantity:1}]);
    setTimeout(() => {
      this.remove_from_wishlist(sku_id);
    }, 100);
  }

  remove_from_wishlist(sku_id:any){
    this.common.delete_request(this.common.createUrl(appApi.wishlist+'/'+sku_id)).subscribe((resp:any)=>{
      if(resp.status){
        this.common.successMesssage(resp.message);
        this.getWishlistData();
      }else{
        this.common.errorMesssage(resp.message);
      }
    });
  }
}
