import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, of, switchMap, tap } from 'rxjs';
import { CommonService } from 'src/app/services/common.service';
import { appApi } from 'src/app/shared/app.constants';

@Component({
  selector: 'app-pages',
  templateUrl: './pages.component.html',
  styleUrls: ['./pages.component.css']
})
export class PagesComponent {
  pageSlug:any;
  pageData:any;
  breadcumbData=[
    {'title':'Home','route':'/'},
  ];

  constructor(private route:ActivatedRoute,private common:CommonService,private router:Router){
    this.route.paramMap.pipe(
      switchMap(params => {
        this.pageSlug = params.get('slug') ?? '';
        return this.getPageData(this.pageSlug);
      })
    ).subscribe();
  }

  getPageData(pageSlug:any){
    return this.common.get_request(this.common.createUrl(appApi.getPolicyDetails+pageSlug)).pipe(
      tap((resp: any) => {
        if (resp.status) {
          this.pageData = resp.data;
          this.breadcumbData.push({'route':'','title':resp.data.title});
        }
      }),
      catchError(err => {
        this.router.navigate(['/']);
        return of(null); // Ensures stream continues even on error
      })
    );
  }
}
