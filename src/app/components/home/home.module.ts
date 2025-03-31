import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { SliderComponent } from './slider/slider.component';
import { CommonComponentsModule } from '../common-components/common-components.module';
import { FeaturedProductComponent } from './featured-product/featured-product.component';
import { TestimonialComponent } from './testimonial/testimonial.component';


@NgModule({
  declarations: [
    HomeComponent,
    SliderComponent,
    FeaturedProductComponent,
    TestimonialComponent
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    CommonComponentsModule
  ]
})
export class HomeModule { }
