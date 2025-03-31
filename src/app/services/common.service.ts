import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import iziToast from 'izitoast';
import { environment } from 'src/environments/environment';
import { appApi, defaultImage } from '../shared/app.constants';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './auth.service';
declare var jQuery:any;
@Injectable({
  providedIn: 'root'
})
export class CommonService {

  private cartCountSource = new BehaviorSubject<number>(0);
  private wishlistCountSource = new BehaviorSubject<number>(0);

  cartCount$ = this.cartCountSource.asObservable();
  wishlistCount$ = this.wishlistCountSource.asObservable();

  constructor(public http:HttpClient,private auth:AuthService) { }

  setCartCount(count: number): void {
    this.cartCountSource.next(count);
  }

  setWishlistCount(count: number): void {
    this.wishlistCountSource.next(count);
  }

  successMesssage(msg:any,title:any='',pos:any='topRight'){
    let option = {
      title: title,
      message: msg,
      position: pos,
      close: true,
      closeOnClick: true
    };
    iziToast.success(option);
  }

  errorMesssage(msg:any,title:any='',pos:any='topRight'){
    let option = {
      title: title,
      message: msg,
      position: pos,
      close: true,
      closeOnClick: true
    };
    iziToast.error(option);
  }

  infoMesssage(msg:any,title:any='',pos:any='topRight'){
    let option = {
      title: title,
      message: msg,
      position: pos,
      close: true,
      closeOnClick: true
    };
    iziToast.info(option);
  }

  warningMesssage(msg:any,title:any='',pos:any='topRight'){
    let option = {
      title: title,
      message: msg,
      position: pos,
      close: true,
      closeOnClick: true
    };
    iziToast.warning(option);
  }

  showMesssage(msg:any,title:any='',pos:any='topRight'){
    let option = {
      title: title,
      message: msg,
      position: pos,
      close: true,
      closeOnClick: true
    };
    iziToast.show(option);
  }

  clearValidationErrors(form: any,timer=5000) {
    setTimeout(() => {
      Object.keys(form.controls).forEach(key => {
        let control = form.get(key);
        if (control) {
          control.markAsPristine();
          control.markAsUntouched();
        }
      });
      // return form;
    }, timer);
  }

  get_request(URL:any){
    return this.http.get(URL);
  }

  post_request(URL:any,data:any=""){
    return this.http.post(URL,data);
  }

  form_request(URL:any,Data:any){
    return this.http.post(URL,this.form_data_convert(Data));
  }

  delete_request(URL:any){
    return this.http.delete(URL);
  }

  getCount() {
    let cart = this.getCart();
    this.setCartCount(cart.length);
    this.setWishlistCount(1);
  }

  form_data_convert(Data:any){
    const formData: FormData = new FormData();
    const formValue = Data.value;
    for (const key in formValue) {
      formData.append(key, formValue[key] == null ? '' : formValue[key]);
    }
    return formData;
  }

  sanitizeFormData(formData: any) {
    let sanitizedData: any = {};
    Object.keys(formData).forEach(key => {
        sanitizedData[key] = formData[key] === null ? '' : formData[key];
    });
    return sanitizedData;
  }

  createUrl(path:any){
    return environment.apiUrl+path;
  }

  onUserImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = defaultImage.user;
  }

  onImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = defaultImage.image;
  }

  startLoader(){
    jQuery('#preloader-active').delay(450).fadeIn('slow');
  }

  stopLoader(){
    jQuery('#preloader-active').delay(450).fadeOut('slow');
  }

  sidebarToggle(){
    if(jQuery('.th-menu-wrapper').hasClass('th-body-visible')){
      jQuery('.th-menu-wrapper').removeClass('th-body-visible');
    }else{
      jQuery('.th-menu-wrapper').addClass('th-body-visible');
    }
  }

  sidebarClose(){
    if(jQuery('.th-menu-wrapper').hasClass('th-body-visible')){
      jQuery('.th-menu-wrapper').removeClass('th-body-visible');
    }
  }

  private encodeData(data: any): string {
    return btoa(unescape(encodeURIComponent(JSON.stringify(data))));
  }

  // Decode data from Base64
  private decodeData(encodedData: string): any {
    return JSON.parse(decodeURIComponent(escape(atob(encodedData))));
  }

  // Get cart items (Decode before returning)
  getCart(): any[] {
    const encodedCart = localStorage.getItem('cartData');
    return encodedCart ? this.decodeData(encodedCart) : [];
  }

  mergeCartAndStore(apiCart: any[]): void {
    console.log('apiCart',apiCart);
    const localCart = this.getCart();
    const mergedCart = [...apiCart];
    console.log('localCart',localCart);
    console.log('mergedCart',mergedCart);
    localCart.forEach(localItem => {
      const existingItemIndex = mergedCart.findIndex(apiItem => apiItem.sku_id === localItem.sku_id);

      if (existingItemIndex === -1) {
        // If SKU does not exist in API cart, add it from local cart
        mergedCart.push({ sku_id: localItem.sku_id, quantity: localItem.quantity });
      }
    });
    console.log('mergedCart2',mergedCart);
    // Store the merged cart back in localStorage (encoded)
    localStorage.setItem('cartData', this.encodeData(mergedCart));
    this.getCount();
    // localStorage.setItem('cartData', this.encodeData(apiCart));
  }

  beforeAddToCart(sku_id:any,quantity:any,stock:any){
    if(quantity<1){
      this.errorMesssage('Minimum 1 quantity is required.')
    }
    else {
      if(stock>quantity){
        this.addToCart(sku_id,quantity);
        this.updateAuthUserCart([{sku_id:sku_id,quantity: quantity}]);
        this.successMesssage('Product added into cart.')
      }else{
        this.errorMesssage('Enter quantity is more than available quantity.')
      }
    }
  }

  updateAuthUserCart(data:any=[]){
    if(this.auth.isAuthenticated()){
      if(data.length == 0){
        data = this.getCart();
      }
      if(data.length>0){
        this.post_request(this.createUrl(appApi.cartAuth),data).subscribe((resp:any)=>{
          if(resp.status){
            this.mergeCartAndStore(resp.data.data);
            if(resp.data.isValid){
              // this.successMesssage(resp.message);
            }else{
              this.errorMesssage(resp.message);
            }
          }
        });
      }
    }
  }

  // Add item to cart (Encode before storing)
  addToCart(sku_id: any, quantity: any=1): void {
    let cart = this.getCart();
    quantity = parseInt(quantity, 10); // Ensure qty is an integer

    if (isNaN(quantity) || quantity <= 0) return; // Ignore invalid quantities

    const index = cart.findIndex(item => item.sku_id === sku_id);

    if (index > -1) {
      cart[index].quantity = quantity; // Update existing item quantity
    } else {
      cart.push({ sku_id, quantity }); // Add new item
    }
    localStorage.setItem('cartData', this.encodeData(cart));
    this.getCount();
  }

  // Remove item from cart
  removeFromCart(sku_id: any): void {
    let cart = this.getCart();
    cart = cart.filter(item => item.sku_id !== sku_id);
    localStorage.setItem('cartData', this.encodeData(cart));
  }

  // Clear cart
  clearCart(): void {
    localStorage.removeItem('cartData');
  }

  // Check if SKU exists in cart
  checkSkuInCart(sku_id: any): boolean {
    const cart = this.getCart();
    return cart.some(item => item.sku_id == sku_id);
  }

  // Get Quantity if SKU exists in cart
  getSkuQtyInCart(sku_id: any) {
    const cart = this.getCart();
    const item = cart.find(item => item.sku_id == sku_id);
    return item ? item.quantity : 0;
  }

  addtoWishlist(sku_id:any){
    if(this.auth.isAuthenticated()){
      const formData = new FormData();
      formData.set('sku_id', sku_id);
      this.post_request(this.createUrl(appApi.wishlist),formData).subscribe((resp:any)=>{
        if(resp.status){
          this.successMesssage(resp.message);
        }else{
          this.errorMesssage(resp.message);
        }
        return resp.status;
      });
    }
  }
}
