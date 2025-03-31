import { Component, OnInit, Renderer2 } from '@angular/core';
import { CommonService } from './services/common.service';
import { appApi } from './shared/app.constants';
import { NavigationEnd, Router } from '@angular/router';
import { ScriptLoaderService } from './services/script-loader.service';
import { AuthService } from './services/auth.service';
import { CommondataService } from './services/commondata.service';
declare var jQuery:any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'shopmate';
  commonData:any;
  constructor(private renderer: Renderer2,private common:CommonService,private auth:AuthService,private router: Router, private scriptLoader: ScriptLoaderService,private commonDataService: CommondataService) {}

  ngOnInit(): void {
    // console.log('init');yce.getCommonData();
    this.router.events.subscribe((event:any) => {
      if (event instanceof NavigationEnd) {
        this.auth.getItems();
        this.commonDataService.getCommonData();
        this.common.sidebarClose();
        this.common.getCount();
        jQuery("html, body").animate({ scrollTop: 0 }, 750);
      }
    });
  }

  // getCommonData(){
  //   this.common.get_request(this.common.createUrl(appApi.getCommonData)).subscribe((resp:any)=>{
  //     if(resp.status){
  //       this.commonData = resp.data;
  //     }
  //   },
  //   (err:any)=>{

  //   },()=>{
  //     setTimeout(() => {
  //       this.scriptLoader.loadScript('/assets/js/main.js', () => {
  //         console.log('Main.js executed after route change');
  //       });
  //     }, 200);
  //   });
  // }
}
