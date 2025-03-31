import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { CommonService } from 'src/app/services/common.service';
import { appApi } from 'src/app/shared/app.constants';
declare var jQuery:any;

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  isSubmitDisable=false;
  profileData:any;
  UserName:any;
  ProfileForm = new FormGroup({
    'first_name': new FormControl(''),
    'last_name': new FormControl(''),
    'email': new FormControl(''),
    'gender': new FormControl(''),
    'dob': new FormControl(''),
  });

  constructor(private common:CommonService,private auth:AuthService){
    this.auth.getUserMobile().subscribe(userMobile => {
      this.UserName = userMobile;
    });
  }

  ngOnInit(): void {
    this.get_profile();
  }

  get_profile(){
    const that = this;
    this.common.get_request(this.common.createUrl(appApi.userProfile)).subscribe((resp:any)=>{
      if(resp.status){
        this.ProfileForm.controls.first_name.setValue(resp.data.first_name);
        this.ProfileForm.controls.last_name.setValue(resp.data.last_name);
        this.ProfileForm.controls.email.setValue(resp.data.email);
        this.ProfileForm.controls.gender.setValue(resp.data.gender);
        this.ProfileForm.controls.dob.setValue(resp.data.dob);
      }else{
        this.common.errorMesssage(resp.message);
      }
    },
    (err: any) => {
    },
  ()=>{
    jQuery('.datepicker').datepicker({
      format: 'dd/mm/yyyy',
      endDate: new Date()
    }).on('change',function(e:any){
      that.ProfileForm.controls.dob.setValue(e.target.value);
    });
  });
  }

  save_profile(){
    this.isSubmitDisable = true;
    this.common.form_request(this.common.createUrl(appApi.userProfile),this.ProfileForm).subscribe((resp:any)=>{
      if(resp.status){
        this.common.successMesssage(resp.message);
        let userData = resp.data;
        localStorage.setItem('userData',btoa(`${userData.first_name}:${userData.email}:${userData.mobile_no}`));
        this.auth.userName.next(userData.first_name);
        this.auth.userEmail.next(userData.email);
        this.auth.userMobile.next(userData.mobile_no);
      }else{
        this.common.errorMesssage(resp.message);
      }
    },
    (err: any) => {
      this.isSubmitDisable = false;
    },
    ()=>this.isSubmitDisable = false);
  }
}
