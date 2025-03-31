import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductSlideItemsComponent } from './product-slide-items.component';

describe('ProductSlideItemsComponent', () => {
  let component: ProductSlideItemsComponent;
  let fixture: ComponentFixture<ProductSlideItemsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProductSlideItemsComponent]
    });
    fixture = TestBed.createComponent(ProductSlideItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
