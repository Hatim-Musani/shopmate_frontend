import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { catchError, switchMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { CommonService } from 'src/app/services/common.service';
import { appApi } from 'src/app/shared/app.constants';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.css']
})
export class OrderDetailsComponent {
  @ViewChild('reviewSection') reviewSection!: ElementRef;
  order_hash:any
  orderData:any;
  isSubmitDisable=false;

  orderReviewForm: FormGroup = new FormGroup({
    order_hash: new FormControl<string>('',[Validators.required]),
    rating: new FormControl<string>('0',[Validators.required]),
    description: new FormControl<string>('',[Validators.required]),
  });

  constructor(private route:ActivatedRoute,public common:CommonService){
    this.route.paramMap.pipe(
      switchMap(params => {
        this.order_hash = params.get('hash') ?? '';
        return this.getOrderDetails(this.order_hash);
      })
    ).subscribe();
  }

  getOrderDetails(orderHash:any){
      const formData = new FormData();
      formData.set('order_hash', orderHash);
      return this.common.post_request(this.common.createUrl(appApi.orderDetails), formData).pipe(
        tap((resp: any) => {
          if (resp.status) {
            this.orderData = resp.data;
            this.orderReviewForm.controls.order_hash.setValue(orderHash);
            if(resp.data.order_review != undefined && resp.data.order_review.length != 0){
              this.orderReviewForm.controls.rating.setValue(resp.data.order_review.rating);
              this.orderReviewForm.controls.description.setValue(resp.data.order_review.description);
            }else{
              this.orderReviewForm.controls.rating.setValue('0');
              this.orderReviewForm.controls.description.setValue('');
            }
          }
        }),
        catchError(err => {
          this.common.errorMesssage('Something went wrong, please try again later.');
          return of(null); // Ensures stream continues even on error
        })
      );
    }

    onRatingChange(rating: any) {
      this.orderReviewForm.controls.rating.setValue(rating.rating);
    }

    submit_review(){
      if (!this.orderReviewForm.valid) {
        this.orderReviewForm.markAllAsTouched();
        this.common.clearValidationErrors(this.orderReviewForm);
      } else {
        this.isSubmitDisable = true;
        this.common.form_request(this.common.createUrl(appApi.orderReview), this.orderReviewForm).subscribe((resp: any) => {
          if (resp.status == true) {
            this.common.successMesssage(resp.message);
          }
          else {
            this.common.errorMesssage(resp.message);
          }
        },
        (err: any) => {
          this.isSubmitDisable = false;
        },
        ()=>this.isSubmitDisable = false);
      }
    }

    goToReview(){
      const section = this['reviewSection']?.nativeElement;
      if (section) {
        section.scrollIntoView({ behavior: 'smooth',block: 'start' });
      }
    }
}
