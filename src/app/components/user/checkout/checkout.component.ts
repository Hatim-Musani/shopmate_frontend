import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CommonService } from 'src/app/services/common.service';
import { appApi } from 'src/app/shared/app.constants';
declare var jQuery:any;
declare var Razorpay: any;

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  isSubmitDisable = false;
  breadcumbData=[
    {'title':'Home','route':'/'},
    {'title':'Checkout','route':''},
  ];
  cartData:any;
  couponsList:any;
  addressData:any;
  billingAddress:any;
  checkoutCalculation:any;
  billingId:any='';
  couponCode:any='';
  paymentInitData:any;

  constructor(public common:CommonService,private auth:AuthService,private route:Router){}

  ngOnInit(): void {
    this.getCartData();
  }
  getCartData(){
    let cart = this.common.getCart();
    if(cart.length>0){
      this.common.get_request(this.common.createUrl(appApi.cartAuth)).subscribe((resp:any)=>{
        if (resp.status == true) {
          this.cartData = resp.data;
          this.getCheckoutCalculation();
          this.getAddressData();
          this.getCouponCodes();
        }
        else {
          this.common.errorMesssage(resp.message);
        }
      },
      (err: any) => {
      },
      ()=>{

      });
    }else{
      this.common.errorMesssage('Cart is empty, shop now!');
      this.route.navigate(['/product']);
    }
  }

  getCouponCodes(){
    this.common.get_request(this.common.createUrl(appApi.couponsList)).subscribe((resp:any)=>{
      if (resp.status == true) {
        this.couponsList = resp.data;
      }
      else {
        this.common.errorMesssage(resp.message);
      }
    },
    (err: any) => {
    },
    ()=>{});
  }

  getCheckoutCalculation(){
    const formData = new FormData();
    formData.set('billing_id', this.billingId);
    formData.set('code', this.couponCode);
    this.common.post_request(this.common.createUrl(appApi.checkout),formData).subscribe((resp:any)=>{
      if (resp.status == true) {
        this.checkoutCalculation = resp.data;
        if(resp.data.error_message != ''){
          this.common.errorMesssage(resp.data.error_message);
        }
      }
      else {
        this.common.errorMesssage(resp.message);
      }
    },
    (err: any) => {
    },
    ()=>{});
  }

  getAddressData(){
    this.common.get_request(this.common.createUrl(appApi.userAddress)).subscribe((resp: any) => {
      if(resp.data.length>0){
        this.addressData = resp.data;
        let address = this.addressData.find((o:any)=> o.is_default == 1 );
        if(address != undefined && address != null){
          this.billingAddress = address;
          this.billingId = address.id;
        }
      }
    },
    (err: any) => {
      this.addressData = undefined;
    });
  }

  select_address(){
    if(this.billingAddress != undefined){
      jQuery("#addressCheckbox"+this.billingAddress.AddressID).prop("checked", true);
    }else{
      jQuery("input[name='addressCheckbox']").prop("checked", false);
    }
    this.hideShowAddressModal();
  }

  hideShowAddressModal(action='show'){
    jQuery('#AddressModal').modal(action);
  }

  submit_address(type:any,id:any=''){
    if(type == 'radio'){
      this.billingId = id;
    }else{
      let address = this.addressData.find((o:any)=> o.id == this.billingId );
      if(address != undefined && address != null){
        this.billingAddress = address;
        this.getCheckoutCalculation();
      }
      this.hideShowAddressModal('hide');
    }
  }

  select_coupon(code:any){
    this.couponCode = code;
    this.getCheckoutCalculation();
    jQuery('#discountCouponModal').modal('hide');
  }

  copy_coupon_code(code:any){
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code)
        .then(() => {
          this.common.successMesssage('Coupon code copied!');
        })
        .catch(error => {
          console.error('Error copying text: ', error);
        });
    } else {
      const tempInput = document.createElement('input');
      document.body.appendChild(tempInput);
      tempInput.value = code;
      tempInput.select();

      try {
        document.execCommand('copy');
        this.common.successMesssage('Coupon code copied!');
      } catch (err) {
        console.error('Unable to copy text: ', err);
      }

      document.body.removeChild(tempInput);
    }
  }

  apply_coupon(){
    if(this.couponCode != ''){
      this.getCheckoutCalculation();
    }else{
      this.common.errorMesssage('Please enter coupon code.')
    }
  }

  onSearchClear(){
    this.getCheckoutCalculation();
  }

  paymentInit(){
    if(this.billingAddress != undefined){
      const that = this;
      const formData = new FormData();
      formData.set('billing_id', this.billingId);
      formData.set('order_type', 'online');
      formData.set('code', this.couponCode);
      this.common.post_request(this.common.createUrl(appApi.paymentInit),formData).subscribe((resp:any)=>{
        if (resp.status == true) {
          this.paymentInitData = resp.data;
          var options = resp.data.options;
          options.modal = {
            ondismiss: function () {
              let response = {
                "razorpay_order_id" : that.paymentInitData.options.order_id,
                "transaction_id" : that.paymentInitData.transaction_id,
                "status":'failed'
              }
              that.paymentVerify(response);
            }
          }
          options.handler = async function (response:any) {
            response.status = 'success';
            response.transaction_id = that.paymentInitData.transaction_id;
            that.paymentVerify(response);
          }
          const rzp1 = new Razorpay(options);
          rzp1.open();
        }
        else {
          this.common.errorMesssage(resp.message);
        }
      },
      (err: any) => {
      },
      ()=>{});
    }else{
      this.common.errorMesssage('Please select adddress.');
    }
  }

  paymentVerify(data:any={}){
    console.log(data);
    this.common.post_request(this.common.createUrl(appApi.paymentVerify),data).subscribe((resp:any)=>{
      if(resp.status){
        if(data.status == 'success'){
          this.common.successMesssage(resp.message);
        }else{
          this.common.errorMesssage(resp.message);
        }
      }else{
        this.common.errorMesssage(resp.message);
      }
      localStorage.removeItem('cartData');
      this.route.navigate(['/order/details',resp.data.order_hash]);
    });
  }
}
