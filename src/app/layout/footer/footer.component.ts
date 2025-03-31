import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CommonService } from 'src/app/services/common.service';
import { CommondataService } from 'src/app/services/commondata.service';
declare var jQuery:any;

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  commonData:any;
  year = new Date().getFullYear();
  constructor(private auth:AuthService,private common:CommonService,private cdr:ChangeDetectorRef,private router:Router,private commonDataService:CommondataService){
    this.commonDataService.commonData$.subscribe(data => {
      this.commonData = data;
    });
  }

  logout(){
    jQuery('#LogoutModal').modal('hide');
    localStorage.clear();
    this.auth.isLoginSubject.next(false);
    this.auth.userName.next(null);
    this.auth.userEmail.next(null);
    this.auth.userMobile.next(null);
    this.common.setCartCount(0);
    this.cdr.detectChanges();
    this.router.navigate(['/']);
  }
}
