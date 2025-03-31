import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, switchMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { CommonService } from 'src/app/services/common.service';
import { appApi } from 'src/app/shared/app.constants';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
declare var jQuery:any;

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  filterForm: FormGroup;
  categorySlug='';
  searchValue = '';
  pageName='Shop';
  filterData:any;
  isSubmitDisable:any=false;
  productData:any;
  breadcumbData=[
    {'title':'Home','route':'/'},
    {'title':'Shop','route':''},
  ];

  constructor(private route: ActivatedRoute,private common:CommonService,private router:Router,private fb: FormBuilder){
    this.route.queryParams.subscribe(params => {
      this.searchValue = params['search']??'';
    });
    this.route.paramMap.pipe(
      switchMap(params => {
        this.categorySlug = params.get('slug') ?? '';
        return this.getProductList(this.categorySlug);
      })
    ).subscribe();
    this.filterForm = this.fb.group({
      selectedModels: this.fb.array([]),
      selectedBrands: this.fb.array([]),
      selectedAttributes: this.fb.array([])
    });
  }

  getFilterData(isModelOpen=false){
    const formData = new FormData();
    formData.set('category_slug', this.categorySlug);
    return this.common.post_request(this.common.createUrl(appApi.productFilter), formData).pipe(
      tap((resp: any) => {
        if (resp.status) {
          this.filterData = resp.data;
        }
      }),
      catchError(err => {
        this.common.errorMesssage('Something went wrong, please try again later.');
        return of(null); // Ensures stream continues even on error
      }),
      tap(() => {
        if (isModelOpen) {
          this.hideShowFilter('show');
        }
      }),
    );
  }

  getProductList(categorySlug: string,isHideModel=false){
    let postData = {
      category_slug:categorySlug,
      search:this.searchValue??'',
      brand_id:this.filterForm?.value?.selectedBrands,
      model_id:this.filterForm?.value?.selectedModels,
      attribute_value_id:this.filterForm?.value?.selectedAttributes,
    }
    return this.common.post_request(this.common.createUrl(appApi.productList),postData).pipe(
      tap((resp: any) => {
        if (resp.status) {
          this.productData = resp.data;
          if(isHideModel){
            this.hideShowFilter('hide');
          }
        }
      }),
      catchError(err => {
        this.productData= err.error.data;
        // this.common.errorMesssage('Something went wrong, please try again later.');
        return of(null); // Ensures stream continues even on error
      })
    );
  }

  hideShowFilter(action:any){
    if(this.filterData != undefined){
      jQuery('#filterModal').modal(action);
    }else{
      this.getFilterData(true).subscribe();
    }
  }

  get selectedModels(): FormArray {
    return this.filterForm.get('selectedModels') as FormArray;
  }

  get selectedBrands(): FormArray {
    return this.filterForm.get('selectedBrands') as FormArray;
  }

  get selectedAttributes(): FormArray {
    return this.filterForm.get('selectedAttributes') as FormArray;
  }

  // Handle checkbox change event
  onCheckboxChange(event: any, arrayName: string, id: number) {
    const formArray = this.filterForm.get(arrayName) as FormArray;
    if (event.target.checked) {
      formArray.push(this.fb.control(id.toString()));
    } else {
      const index = formArray.controls.findIndex(control => control.value == id);
      formArray.removeAt(index);
    }
  }

  applyFilter(){
    let selectedBrands = this.filterForm?.value?.selectedBrands?.length;
    let selectedModels = this.filterForm?.value?.selectedModels?.length;
    let selectedAttributes = this.filterForm?.value?.selectedAttributes?.length;
    if(selectedBrands == 0 && selectedModels == 0 && selectedAttributes == 0){
      this.common.errorMesssage('Please select options for filter.')
    }else{
      this.getProductList(this.categorySlug,true).subscribe();
    }
  }

  clearFilter(){
    jQuery('#filterAccordion input[type="checkbox"]').prop('checked', false);
    (this.filterForm.get('selectedBrands') as FormArray).clear();
    (this.filterForm.get('selectedModels') as FormArray).clear();
    (this.filterForm.get('selectedAttributes') as FormArray).clear();

    this.filterForm.updateValueAndValidity();
    this.getProductList(this.categorySlug,true).subscribe();
  }
}
