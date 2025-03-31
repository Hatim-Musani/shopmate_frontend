import { Injectable, ErrorHandler } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { errorMessage } from '../shared/app.constants';
import { CommonService } from './common.service';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})

export class ErrorLogService extends ErrorHandler {

  constructor(public common: CommonService,public router: Router,public auth:AuthService) {
    super();
  }
  override handleError(error: any) {
    if (error instanceof HttpErrorResponse) {
      if (typeof error.error.message !== 'undefined') {
        if(error.error.errors != undefined){
          this.common.errorMesssage(error.error.errors);
        }else{
          this.common.errorMesssage(error.error.message);
        }
        if (error.status === 401) {
          this.auth.clearAuthStorage();
          this.router.navigate(['/']);
        }
      } else if (typeof error.message !== 'undefined') {
        if (error.status === 404) {
          this.common.errorMesssage(errorMessage.pageNotFound, '404');
        } else if (error.status === 401) {
          this.common.errorMesssage(errorMessage.tokenError, '401');
          this.auth.clearAuthStorage();
          this.router.navigate(['/']);
        } else if (error.status === 500) {
          this.common.errorMesssage(errorMessage.internalServerError, '500');
        } else if (error.status === 403) {
          this.common.errorMesssage(errorMessage.forbidden, '403');
        } else if (error.status === 0) {
          this.common.errorMesssage(errorMessage.unknownError, '0');
        }
      } else if (typeof error.status !== 'undefined') {
        this.common.errorMesssage(error.status.toString(), '');
      } else {
        this.common.errorMesssage(errorMessage.httpError, '');
      }
    } else if (error instanceof TypeError) {
      if (typeof error.message !== 'undefined') {
        this.common.errorMesssage(error.message, '');
      } else {
        this.common.errorMesssage(errorMessage.typeError, '');
      }
    } else if (error instanceof Error) {
      if (typeof error.message !== 'undefined') {
        this.common.errorMesssage(error.message, '');
      } else {
        this.common.errorMesssage(errorMessage.generalError, '');
      }
    } else if (error instanceof ErrorEvent) {
      if (typeof error.message !== 'undefined') {
        this.common.errorMesssage(error.message, '');
      } else {
        this.common.errorMesssage(errorMessage.generalError, '');
      }
    } else if (typeof error !== 'undefined') {
      this.common.errorMesssage(error, '');
    }
  }
  handleSuccess(message: any) {
    this.common.successMesssage(message, '');
  }
  handleWarning(message: any) {
    this.common.warningMesssage(message, '');
  }
}
