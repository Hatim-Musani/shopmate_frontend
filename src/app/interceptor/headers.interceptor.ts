import { Injectable } from '@angular/core';
// import { ToastContainerDirective, ToastrService } from 'ngx-toastr';
import { appApi } from "../shared/app.constants";
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpEventType,
  HttpResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from "rxjs/operators";
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { ErrorLogService } from '../services/error-log.service';
import { CommonService } from '../services/common.service';

@Injectable()
export class HeadersInterceptor implements HttpInterceptor {

  constructor(private route: Router,private common: CommonService,private errorHandle:ErrorLogService) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    let accessToken = localStorage.getItem('accessToken') || '';
    const req = request.clone({
      setHeaders: {
        'Authorization': 'Bearer ' + accessToken,
        'X-SHOPMATE-API-KEY': 'c2hvcG1hdGU6c2hvcG1hdGVAMTIz'
      }
    })
    return next.handle(req).pipe(
      tap({
        next: (event) => {
          if (event instanceof HttpResponse) {
            if (event.status == 401) {
              this.errorHandle.handleError(event);
              localStorage.clear();
              this.route.navigate(['/']);
            }
          }
          return event;
        },
        error: (error) => {
          this.errorHandle.handleError(error);
        }
      }));
  }
}
