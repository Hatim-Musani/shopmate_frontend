import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./components/home/home.module').then( m => m.HomeModule)
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then( m => m.AuthModule)
  },
  {
    path: 'product',
    loadChildren: () => import('./components/product/product.module').then( m => m.ProductModule)
  },
  {
    path: 'new-arrivals',
    loadChildren: () => import('./components/product/product.module').then( m => m.ProductModule)
  },
  {
    path: 'aboutus',
    loadChildren: () => import('./components/about-us/about-us.module').then( m => m.AboutUsModule)
  },
  {
    path: 'contact',
    loadChildren: () => import('./components/contact/contact.module').then( m => m.ContactModule)
  },
  {
    path: 'pages',
    loadChildren: () => import('./components/pages/pages.module').then( m => m.PagesModule)
  },
  {
    path: 'cart',
    loadChildren: () => import('./components/user/cart/cart.module').then( m => m.CartModule)
  },
  {
    path: 'profile',
    loadChildren: () => import('./components/user/profile/profile.module').then( m => m.ProfileModule),
    canActivate:[authGuard]
  },
  {
    path: 'wishlist',
    loadChildren: () => import('./components/user/wishlist/wishlist.module').then( m => m.WishlistModule),
    canActivate:[authGuard]
  },
  {
    path: 'address',
    loadChildren: () => import('./components/user/address/address.module').then( m => m.AddressModule),
    canActivate:[authGuard]
  },
  {
    path: 'checkout',
    loadChildren: () => import('./components/user/checkout/checkout.module').then( m => m.CheckoutModule),
    canActivate:[authGuard]
  },
  {
    path: 'order',
    loadChildren: () => import('./components/user/order/order.module').then( m => m.OrderModule),
    canActivate:[authGuard]
  },
  { path: '', redirectTo:'/', pathMatch:'full' },
  { path:'**', redirectTo:'/', pathMatch:'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
