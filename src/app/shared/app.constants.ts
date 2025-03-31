import { environment } from '../../environments/environment';

export function createUrl(actionName: string): string {
  return `${environment.apiUrl}${actionName}`;
}

export const appApi = {
  sendOtp:'send_otp',
  verifyOtp:'verify_otp',
  userProfile:'user/profile',

  getCommonData: 'master/get_common',
  getHome: 'home',
  getTestimonials: 'testimonials',
  getAboutUs: 'aboutus',

  productList:'product',
  productFilter:'product/filter',
  productDetails:'product/details',

  cartUnauth:'cart/only',
  cartAuth:'cart',

  wishlist:'wishlist',

  checkout:'checkout',
  couponsList:'checkout/coupons',
  paymentInit:'checkout/payment_init',
  paymentVerify:'checkout/payment_verify',

  userAddress:'user/address',
  pincodeDetails:'master/pincode',
  removeUserAddress:'user/address/delete/',
  setAsDefaultAddress:'user/address/set_default/',

  getPolicyDetails:'master/policy_details/',

  orderList:'order',
  orderDetails:'order/details',
  orderReview:'order/review',
};

export const errorMessage = {
  pageNotFound: 'Page not found',
  forbidden: 'Forbidden',
  internalServerError: 'Internal Server error',
  unknownError: 'Unknown Error (Response not get)',
  httpError: 'There was an HTTP error.',
  typeError: 'There was a Type error.',
  generalError: 'There was a general error.',
  somethingWrong: 'Nobody threw an Error but something wrong!',
  tokenError: 'Session expired please login again'
};

export const apiMessage = {
  errorHeader: 'Something went wrong!',
  errorMessage: 'Please try again.',
};

export const defaultImage = {
  user: 'assets/images/no_user.jpg',
  image: 'assets/images/no_image.png',
};

export const Patterns = {
  email: /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  mobileNumber: /^[0-9]{10}$/
}

export class AppConstants { }
