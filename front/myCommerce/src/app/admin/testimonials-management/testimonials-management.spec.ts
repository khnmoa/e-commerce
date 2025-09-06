import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestimonialsManagement } from './testimonials-management';

describe('TestimonialsManagement', () => {
  let component: TestimonialsManagement;
  let fixture: ComponentFixture<TestimonialsManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestimonialsManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestimonialsManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
