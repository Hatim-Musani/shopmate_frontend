import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { catchError, switchMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { appApi } from 'src/app/shared/app.constants';
import { CommonService } from 'src/app/services/common.service';
declare var jQuery:any;

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent {
  @ViewChild('productSection') productSection!: ElementRef;
  productSlug:any;
  productData:any;
  modelId:any;
  attributeValues:any=[];
  breadcumbData=[
    {'title':'Home','route':'/'},
    {'title':'Shop','route':'/product'},
    {'title':'Details','route':''},
  ];

  constructor(private route:ActivatedRoute,public common:CommonService){
    this.route.paramMap.pipe(
      switchMap(params => {
        this.productSlug = params.get('slug') ?? '';
        return this.getProductDetails(this.productSlug);
      })
    ).subscribe();
  }

  getProductDetails(productSlug:any){
    console.log(productSlug);
    const formData = new FormData();
    formData.set('product_slug', productSlug);
    if(this.modelId){
      formData.set('model_id', this.modelId);
    }
    var filterAttribute = this.attributeValues.filter((value:any) => value !== null && value !== "");
    if(filterAttribute && filterAttribute.length>0){
      filterAttribute.forEach((e:any) => {
        formData.set('attribute_value_id[]', e);
      });
    }
    return this.common.post_request(this.common.createUrl(appApi.productDetails), formData).pipe(
      tap((resp: any) => {
        if (resp.status) {
          this.productData = resp.data;
          const section = this['productSection']?.nativeElement;
          if (section) {
            section.scrollIntoView({ behavior: 'smooth',block: 'start' });
          }
          setTimeout(() => {
            this.initSlider();
          }, 1000);
        }
      }),
      catchError(err => {
        this.common.errorMesssage('Something went wrong, please try again later.');
        return of(null); // Ensures stream continues even on error
      })
    );
  }

  attribute_filter(attribute_id:any,attribute_value_id:any){
    this.attributeValues[attribute_id]=attribute_value_id;
    this.getProductDetails(this.productSlug).subscribe();
  }

  add_to_wishlist(sku_id:any){
    let is_add = this.common.addtoWishlist(sku_id);
    this.getProductDetails(this.productSlug).subscribe();
  }

  remove_from_wishlist(sku_id:any){
    this.common.delete_request(this.common.createUrl(appApi.wishlist+'/'+sku_id)).subscribe((resp:any)=>{
      if(resp.status){
        this.common.successMesssage(resp.message);
        this.getProductDetails(this.productSlug).subscribe();
      }else{
        this.common.errorMesssage(resp.message);
      }
    });
  }

  initSlider(){
    const that = this;
    jQuery('.qty-input').val('1');
    jQuery('.quantity').off('click', '.quantity-plus');
    jQuery(".quantity-plus").on("click", function (this:HTMLElement) {
      var $input = jQuery(this).siblings(".qty-input");
      var value = parseInt($input.val(), 10);
      if (!isNaN(value)) {
          $input.val(value + 1);
      }
    });

    jQuery('.quantity').off('click', '.quantity-minus');
    jQuery(".quantity-minus").on("click", function (this:HTMLElement) {
      var $input = jQuery(this).siblings(".qty-input");
      var value = parseInt($input.val(), 10);
      if (!isNaN(value) && value > 1) {
          $input.val(value - 1);
      }
    });

    if(jQuery('#product_model').length){
      if (jQuery('#product_model').hasClass('select2-hidden-accessible')) {
        jQuery('#product_model').select2('destroy');
      }
      jQuery('#product_model').select2().on('change',function(this: HTMLElement){
        that.modelId = jQuery(this).val();
        that.getProductDetails(that.productSlug).subscribe();
      });
    }
    if (jQuery('.slider-for').hasClass('slick-initialized')) {
      jQuery('.slider-for').slick('unslick');
    }
    if (jQuery('.slider-nav').hasClass('slick-initialized')) {
        jQuery('.slider-nav').slick('unslick');
    }

    jQuery('.slider-for').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      arrows: true,
      fade: true,
      asNavFor: '.slider-nav',
      infinite: false
    });
    jQuery('.slider-nav').slick({
      slidesToShow: 5,
      slidesToScroll: 1,
      arrows: false,
      asNavFor: '.slider-for',
      focusOnSelect: true,
      infinite: false,
      responsive: [
          {
              breakpoint: 1200,
              settings: {
                  slidesToShow: 4,
              }
          },
          {
              breakpoint: 768,
              settings: {
                  slidesToShow: 5,
              }
          },
          {
              breakpoint: 420,
              settings: {
                  slidesToShow: 4,
              }
          }
      ]
    });
  }
}
