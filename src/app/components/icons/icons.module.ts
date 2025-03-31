import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductActionComponent } from './product-action/product-action.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ProductRatingComponent } from './product-rating/product-rating.component';
import { StarRatingModule } from 'angular-star-rating';

@NgModule({
  declarations: [
    ProductActionComponent,
    ProductRatingComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    StarRatingModule.forRoot()
  ],
  exports: [
    ProductActionComponent,
    ProductRatingComponent
  ]
})
export class IconsModule { }
