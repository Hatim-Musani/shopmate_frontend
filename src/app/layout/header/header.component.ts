import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CommonService } from 'src/app/services/common.service';
import { CommondataService } from 'src/app/services/commondata.service';
declare var jQuery:any

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnChanges {
  commonData:any;
  isLoggedIn=false;
  UserName:any='';
  UserMobile:any='';
  cartCount:any=0;
  constructor(public common:CommonService,private route:Router,private auth:AuthService,private commonDataService: CommondataService){}

  ngOnInit(): void {
    this.auth.isLoggedIn().subscribe(isLoggedIn => {
      this.isLoggedIn = isLoggedIn;
    });
    this.auth.getUserName().subscribe(userName => {
      this.UserName = userName;
    });
    this.auth.getUserMobile().subscribe(userMobile => {
      this.UserMobile = userMobile;
    });
    this.common.cartCount$.subscribe(count => {
      this.cartCount = count;
    });
    this.commonDataService.commonData$.subscribe(data => {
      this.commonData = data;
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    // if(this.commonData != undefined && this.commonData.cart_data.length>0 && this.isLoggedIn){
    //   this.common.mergeCartAndStore(this.commonData.cart_data);
    //   this.common.getCount();
    // }
  }

  search_product(search:any=''){
    if(search != ''){
      jQuery('#global_search').val('');
      this.route.navigate(['/product/search'], { queryParams: { search: search } });
    }else{
      this.common.errorMesssage('Search something...');
    }
  }
}
