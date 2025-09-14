import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingPlaceFormComponent } from './booking-place-form.component';

describe('BookingPlaceFormComponent', () => {
  let component: BookingPlaceFormComponent;
  let fixture: ComponentFixture<BookingPlaceFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingPlaceFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingPlaceFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
