import { ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';
import { appApi, Patterns } from 'src/app/shared/app.constants';
import Swal from 'sweetalert2';
declare var jQuery:any;

@Component({
  selector: 'app-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.css']
})
export class AddressComponent {
  title='Add Address';
  addressData:any;
  cityList:any;
  isSubmitDisable=false;
  AddEditForm: FormGroup = new FormGroup({
    id: new FormControl<string>(''),
    first_name: new FormControl<string>('',[Validators.required]),
    last_name: new FormControl<string>('',[Validators.required]),
    address_line1: new FormControl<string>('',[Validators.required]),
    address_line2: new FormControl<string>(''),
    landmark: new FormControl<string>(''),
    mobile_no: new FormControl<string | null>('',[Validators.required,Validators.pattern(Patterns.mobileNumber)]),
    postal_code: new FormControl<string>('',[Validators.required,Validators.pattern(/^[0-9]{6}$/)]),
    city: new FormControl<string | Number | null>('',[Validators.required]),
    state_name: new FormControl<string>(''),
    is_default: new FormControl<boolean | null>(false),
  });

  constructor(public common:CommonService,private router:Router,private cdr:ChangeDetectorRef){
  }

  ngOnInit(): void {
    this.getAddressData();
  }

  getAddressData(){
    this.common.get_request(this.common.createUrl(appApi.userAddress)).subscribe((resp: any) => {
      this.addressData = resp.data;
    },
    (err: any) => {
      this.addressData = undefined;
    });
  }

  get_city_list(){
    if(this.AddEditForm.controls.postal_code.valid){
      const formData = new FormData();
      formData.set('pincode', this.AddEditForm.controls.postal_code.value);
      this.common.post_request(this.common.createUrl(appApi.pincodeDetails),formData).subscribe((resp: any) => {
        if(resp.status){
          this.cityList = resp.data.city;
          this.AddEditForm.controls.state_name.setValue(resp.data.state[0].name);
          this.cdr.detectChanges();
        }
      },
      (err: any) => {
        this.cityList=undefined;
      });
    }
  }

  removeAddress(id:any){
    Swal.fire({
      title: 'Are you sure?',
      text: "you want to remove this address",
      icon: 'warning',
      showCancelButton: false,
      showDenyButton: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, remove it!',
      denyButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.common.delete_request(this.common.createUrl(appApi.removeUserAddress+id)).subscribe((resp: any) => {
          if (resp.status == true) {
            this.common.successMesssage(resp.message);
            this.getAddressData();
          }
          else {
            this.common.errorMesssage(resp.message);
          }
        },
        (err: any) => {
        });
      }
    })
  }

  setAsDefaultAddress(id:any){
    this.common.get_request(this.common.createUrl(appApi.setAsDefaultAddress+id)).subscribe((resp: any) => {
      if (resp.status == true) {
        this.common.successMesssage(resp.message);
        this.getAddressData();
      }
      else {
        this.common.errorMesssage(resp.message);
      }
    },
    (err: any) => {
    });
  }

  editAddress(id:any){
    let address = this.addressData.find((o:any)=> o.id == id );
    if(address != undefined && address != null){
      this.title="Edit Address";
      this.AddEditForm.controls.id.setValue(address.id);
      this.AddEditForm.controls.first_name.setValue(address.first_name);
      this.AddEditForm.controls.last_name.setValue(address.last_name);
      this.AddEditForm.controls.mobile_no.setValue(address.mobile_no);
      this.AddEditForm.controls.address_line1.setValue(address.address_line1);
      this.AddEditForm.controls.address_line2.setValue(address.address_line2);
      this.AddEditForm.controls.landmark.setValue(address.landmark);
      this.AddEditForm.controls.city.setValue(address.city_id);
      this.AddEditForm.controls.postal_code.setValue(address.postal_code);
      this.get_city_list();
      this.AddEditForm.controls.state_name.setValue(address.state.name);
      this.AddEditForm.controls.is_default.setValue(address.is_default == 1?true:false);
      this.hideShowAddressModal('show',false);
    }
  }

  hideShowAddressModal(action='show',resetForm=true){
    if(resetForm){
      this.AddEditForm.reset({
        'first_name':'',
        'last_name':'',
        'mobile_no':'',
        'address_line1':'',
        'address_line2':'',
        'landmark':'',
        'postal_code':'',
        'city':'',
        'state_name':'',
        'isDefault':false
      });
    }
    this.cityList=undefined;
    jQuery('#AddressModal').modal(action);
  }

  submit_form() {
    if (!this.AddEditForm.valid) {
      this.AddEditForm.markAllAsTouched();
      this.common.clearValidationErrors(this.AddEditForm);
    } else {
      this.isSubmitDisable = true;
      this.common.form_request(this.common.createUrl(appApi.userAddress), this.AddEditForm).subscribe((resp: any) => {
        if (resp.status == true) {
          this.common.successMesssage(resp.message);
          this.hideShowAddressModal('hide');
          this.getAddressData();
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
}
