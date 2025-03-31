import { Component, Input } from '@angular/core';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-product-slide-items',
  templateUrl: './product-slide-items.component.html',
  styleUrls: ['./product-slide-items.component.css']
})
export class ProductSlideItemsComponent {
  @Input() product:any;
  constructor(public common:CommonService){}
}
