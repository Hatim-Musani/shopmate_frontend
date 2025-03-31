import { Component } from '@angular/core';
import { CommondataService } from 'src/app/services/commondata.service';

@Component({
  selector: 'app-category-slider',
  templateUrl: './category-slider.component.html',
  styleUrls: ['./category-slider.component.css']
})
export class CategorySliderComponent {
  commonData: any;

  constructor(private commonDataService: CommondataService) {
    this.commonDataService.commonData$.subscribe(data => {
      this.commonData = data;
    });
  }
}
