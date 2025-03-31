import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { CommondataService } from 'src/app/services/commondata.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  commonData:any;
  safeMapUrl:any;
  breadcumbData=[
    {'title':'Home','route':'/'},
    {'title':'Contact Us','route':''},
  ];
  constructor(private commonDataService:CommondataService,private sanitizer: DomSanitizer){
    this.commonDataService.commonData$.subscribe(data => {
      this.safeMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(data.company_details.map_address);
      this.commonData = data;
    });
  }
}
