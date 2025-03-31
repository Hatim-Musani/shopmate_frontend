import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { CommonService } from 'src/app/services/common.service';
import { appApi, Patterns } from 'src/app/shared/app.constants';
import { environment } from 'src/environments/environment';
declare var jQuery:any;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  isSubmitDisable=false;
  otpLength = environment.otpLength;
  isOtpSend=false;
  SendOtpForm = new FormGroup({
    'mobile_no': new FormControl('', [Validators.required,Validators.pattern(Patterns.mobileNumber)])
  });

  ProfileForm = new FormGroup({
    'first_name': new FormControl(''),
    'last_name': new FormControl(''),
    'email': new FormControl(''),
    'gender': new FormControl(''),
    'dob': new FormControl(''),
  });

  VerifyOtpForm = new FormGroup({
    'mobile_no': new FormControl('', [Validators.required]),
    'otp': new FormControl('', [Validators.required, Validators.minLength(this.otpLength)])
  });

  constructor(private common:CommonService,private auth:AuthService){}

  send_otp(){
    if (!this.SendOtpForm.valid) {
      this.SendOtpForm.markAllAsTouched();
      this.common.clearValidationErrors(this.SendOtpForm);
    } else {
      this.isSubmitDisable = true;
      this.common.form_request(this.common.createUrl(appApi.sendOtp),this.SendOtpForm).subscribe((resp:any)=>{
        if(resp.status){
          this.common.successMesssage(resp.message);
          this.VerifyOtpForm.controls.mobile_no.setValue(this.SendOtpForm.controls.mobile_no.value);
          this.isOtpSend=true;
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

  verify_otp(){
    if (!this.VerifyOtpForm.valid) {
      this.VerifyOtpForm.markAllAsTouched();
      this.common.clearValidationErrors(this.VerifyOtpForm);
    } else {
      this.isSubmitDisable = true;
      this.common.form_request(this.common.createUrl(appApi.verifyOtp),this.VerifyOtpForm).subscribe((resp:any)=>{
        if(resp.status){
          this.common.successMesssage(resp.message);
          let userData = resp.user;

          localStorage.setItem('accessToken',resp.token);
          localStorage.setItem('userData',btoa(`${userData.first_name}:${userData.email}:${userData.mobile_no}`));
          this.auth.isLoginSubject.next(true);
          this.auth.userName.next(userData.first_name);
          this.auth.userEmail.next(userData.email);
          this.auth.userMobile.next(userData.mobile_no);
          this.storeCart();
          this.isOtpSend=false;
          this.SendOtpForm.reset({
            'mobile_no':''
          });
          jQuery('#loginModal').modal('hide');
          if(userData.is_new_user){
            setTimeout(() => {
              jQuery('#basicDetailsModal').modal('show');
            }, 1000);
          }
        }else{
          console.log(resp.message);
          this.common.errorMesssage(resp.errors,resp.message);
        }
      },
      (err: any) => {
        this.isSubmitDisable = false;
      },
      ()=>this.isSubmitDisable = false);
    }
  }

  save_profile(){
    console.log(this.ProfileForm.value);
    this.isSubmitDisable = true;
      this.common.form_request(this.common.createUrl(appApi.userProfile),this.ProfileForm).subscribe((resp:any)=>{
        if(resp.status){
          this.common.successMesssage(resp.message);
          let userData = resp.data;
          localStorage.setItem('userData',btoa(`${userData.first_name}:${userData.email}:${userData.mobile_no}`));
          this.auth.userName.next(userData.first_name);
          this.auth.userEmail.next(userData.email);
          this.auth.userMobile.next(userData.mobile_no);
          jQuery('#basicDetailsModal').modal('hide');
        }else{
          this.common.errorMesssage(resp.message);
        }
      },
      (err: any) => {
        this.isSubmitDisable = false;
      },
      ()=>this.isSubmitDisable = false);
  }

  storeCart(){
    let cart = this.common.getCart();
    if(cart.length>0){
      this.common.post_request(this.common.createUrl(appApi.cartAuth),cart).subscribe((resp:any)=>{
        this.common.mergeCartAndStore(resp.data.data);
      });
    }
  }

  change_mobileno(){
    this.isOtpSend=false;
  }

  onOtpValueChange(event:any){
    this.VerifyOtpForm.controls.otp.setValue(event);
  }
}
