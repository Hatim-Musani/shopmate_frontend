import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';
import { appApi } from 'src/app/shared/app.constants';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent {
  orderData:any;
  constructor(public common:CommonService,private router:Router){}

  ngOnInit(): void {
    this.getOrderData();
  }

  getOrderData(){
    this.common.post_request(this.common.createUrl(appApi.orderList)).subscribe((resp: any) => {
      this.orderData = resp.data.records;
    },
    (err: any) => {
      this.orderData = undefined;
    });
  }
}
