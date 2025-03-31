import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductDetailsComponent } from './product-details/product-details.component';

const routes: Routes = [
  {
    path: '',
    component: ProductListComponent,
    title:'New Arrivals'
  },
  {
    path: 'search',
    component: ProductListComponent,
    title:'Search Result'
  },
  {
    path: 'category/:slug',
    component: ProductListComponent,
    title:'Shop'
  },
  {
    path: ':slug',
    component: ProductDetailsComponent,
    title:'Product Details'
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductRoutingModule { }
