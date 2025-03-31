import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { appApi } from '../shared/app.constants';
import { ScriptLoaderService } from './script-loader.service';
import { CommonService } from './common.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CommondataService {
  private commonDataSubject = new BehaviorSubject<any>(null); // Store common data
  commonData$ = this.commonDataSubject.asObservable(); // Observable for components

  constructor(
    private common: CommonService,
    private auth: AuthService,
    private scriptLoader: ScriptLoaderService,
    private router: Router
  ) {
    // this.router.events
    //   .pipe(filter(event => event instanceof NavigationEnd))
    //   .subscribe(() => {
    //     console.log('subscribe');
    //     this.getCommonData(); // Call API on route change
    //   });
  }

  getCommonData() {
    console.log('heder');
    this.common.get_request(this.common.createUrl(appApi.getCommonData)).subscribe(
      (resp: any) => {
        if (resp.status) {
          if(resp.data != undefined && resp.data.cart_data.length>0 && this.auth.isAuthenticated()){
            this.common.mergeCartAndStore(resp.data.cart_data);
            this.common.getCount();
          }
          this.commonDataSubject.next(resp.data); // Store data for components
        }
      },
      (err: any) => {
        console.error('Error fetching common data:', err);
      },
      () => {
        setTimeout(() => {
          this.scriptLoader.loadScript('/assets/js/main.js', () => {
            console.log('Main.js executed after route change');
          });
        }, 200);
      }
    );
  }
}
