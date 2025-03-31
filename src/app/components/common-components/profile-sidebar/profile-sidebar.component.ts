import { Component, Input } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { CommonService } from 'src/app/services/common.service';

@Component({
  selector: 'app-profile-sidebar',
  templateUrl: './profile-sidebar.component.html',
  styleUrls: ['./profile-sidebar.component.css']
})
export class ProfileSidebarComponent {
  @Input() activeMenu:any = 'profile';
  UserName:any = '';
  constructor(private common:CommonService,private auth:AuthService){
    this.auth.getUserMobile().subscribe(userMobile => {
      this.UserName = userMobile;
    });
  }
}
