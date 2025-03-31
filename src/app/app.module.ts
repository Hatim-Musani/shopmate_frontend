import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { HeadersInterceptor } from './interceptor/headers.interceptor';
import { NgxUiLoaderConfig,NgxUiLoaderModule, NgxUiLoaderHttpModule } from "ngx-ui-loader";
import { AuthModule } from './auth/auth.module';

const ngxUiLoaderConfig: NgxUiLoaderConfig = {
  "blur": 15,
  "delay": 0,
  "fastFadeOut": true,
  "fgsColor": "#fff",
  "fgsPosition": "center-center",
  "fgsSize": 0,
  "fgsType": "three-strings",
  "gap": 0,
  "logoPosition": "center-center",
  "logoUrl": "assets/img/theme-img/shopping-loader.gif",
  "masterLoaderId": "master",
  "overlayBorderRadius": "0",
  "overlayColor": "#fff",
  "pbColor": "#08608e",
  "pbDirection": "ltr",
  "pbThickness": 3,
  "hasProgressBar": true,
};

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    RouterModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    NgxUiLoaderModule.forRoot(ngxUiLoaderConfig),
    NgxUiLoaderHttpModule.forRoot({
      showForeground:true,
      // exclude: ["/assets/config.json"],
    }),
    AuthModule
  ],
  providers: [
    {provide: HTTP_INTERCEPTORS,useClass: HeadersInterceptor,multi: true}
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
