import { Component, OnInit } from '@angular/core';
import { CommonService } from 'src/app/services/common.service';
import { ScriptLoaderService } from 'src/app/services/script-loader.service';
import { appApi } from 'src/app/shared/app.constants';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  homeData:any;
  constructor(private common:CommonService,private scriptLoader: ScriptLoaderService){

  }

  ngOnInit(): void {
    this.getHomeData();
  }

  getHomeData(){
    this.common.get_request(this.common.createUrl(appApi.getHome)).subscribe((resp:any)=>{
      if(resp.status){
        this.homeData = resp.data;
      }
    },
    (err:any)=>{

    },()=>{
      setTimeout(() => {
        this.scriptLoader.loadScript('/assets/js/main.js', () => {
        });
      }, 2000);
    });
  }
}
