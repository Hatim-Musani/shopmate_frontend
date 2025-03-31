import { Component } from '@angular/core';
import { CommonService } from 'src/app/services/common.service';
import { ScriptLoaderService } from 'src/app/services/script-loader.service';
import { appApi } from 'src/app/shared/app.constants';
declare var jQuery:any;

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUsComponent {
  breadcumbData=[
    {'title':'Home','route':'/'},
    {'title':'About Us','route':''},
  ];

  testimonialData:any;
  constructor(private common:CommonService,private scriptLoader:ScriptLoaderService){

  }

  ngOnInit(): void {
    this.getTestimonialData();
  }

  getTestimonialData(){
    this.common.get_request(this.common.createUrl(appApi.getTestimonials)).subscribe((resp:any)=>{
      if(resp.status){
        this.testimonialData = resp.data;
      }
    },
    (err:any)=>{

    },()=>{
      setTimeout(() => {
        this.scriptLoader.loadScript('/assets/js/main.js', () => {
        });
      }, 1000);
    });
  }
}
