import { Component, Input } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-product-action',
  templateUrl: './product-action.component.html',
  styleUrls: ['./product-action.component.css']
})
export class ProductActionComponent {
  @Input() product:any;
  isLoggedIn=false;
  constructor(public common:CommonService,public auth:AuthService){
    this.auth.isLoggedIn().subscribe(isLoggedIn => {
      this.isLoggedIn = isLoggedIn;
    });
  }

  add_to_wishlist(sku_id:any){
    let is_add = this.common.addtoWishlist(sku_id);
    console.log(is_add);
  }
}
