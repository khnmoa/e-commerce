import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeveralProductsComponent } from './several-products';

describe('SeveralProductsComponent', () => {
  let component: SeveralProductsComponent;
  let fixture: ComponentFixture<SeveralProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeveralProductsComponent] 
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeveralProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
