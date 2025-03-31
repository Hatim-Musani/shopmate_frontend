import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CommonService } from './common.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isLoginSubject = new BehaviorSubject<boolean>(this.isAuthenticated());
  userName = new BehaviorSubject<string | null>(null);
  userMobile = new BehaviorSubject<string | null>(null);
  userEmail = new BehaviorSubject<string | null>(null);
  profilePic = new BehaviorSubject<string | null>(null);
  constructor(public http:HttpClient) { }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('accessToken');
    return token ? true : false;
  }

  getItems(){
    if(this.isAuthenticated()){
      let userData:any = atob(localStorage.getItem('userData') || '');
      if(userData){
        userData = userData.split(':');
        this.isLoginSubject.next(this.isAuthenticated());
        this.userName.next(userData[0]);
        this.userEmail.next(userData[1]);
        this.userMobile.next(userData[2]);
      }
    }else{
      this.isLoginSubject.next(false);
      this.userName.next(null);
      this.userEmail.next(null);
      this.userMobile.next(null);
    }
  }

  isLoggedIn() {
    return this.isLoginSubject.asObservable();
  }

  getUserName() {
    return this.userName.asObservable();
  }

  getUserMobile() {
    return this.userMobile.asObservable();
  }

  getUserEmail() {
    return this.userEmail.asObservable();
  }
  getProfilePic() {
    return this.profilePic.asObservable();
  }

  clearAuthStorage(){
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userData');
    this.isLoginSubject.next(false);
    this.userName.next(null);
    this.userEmail.next(null);
    this.userMobile.next(null);
  }
}
