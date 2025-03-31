import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CategorySliderComponent } from './category-slider/category-slider.component';
import { ProductSlideItemsComponent } from './product-slide-items/product-slide-items.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { PageBannerComponent } from './page-banner/page-banner.component';
import { ProfileSidebarComponent } from './profile-sidebar/profile-sidebar.component';
import { StarRatingModule } from 'angular-star-rating';
import { IconsModule } from "../icons/icons.module";


@NgModule({
  declarations: [
    CategorySliderComponent,
    ProductSlideItemsComponent,
    PageBannerComponent,
    ProfileSidebarComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    StarRatingModule.forRoot(),
    IconsModule
],
  exports: [
    CategorySliderComponent,
    ProductSlideItemsComponent,
    PageBannerComponent,
    ProfileSidebarComponent,
    SharedModule,
    StarRatingModule
  ]
})
export class CommonComponentsModule { }
