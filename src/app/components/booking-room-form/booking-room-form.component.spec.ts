import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingRoomFormComponent } from './booking-room-form.component';

describe('BookingRoomFormComponent', () => {
  let component: BookingRoomFormComponent;
  let fixture: ComponentFixture<BookingRoomFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingRoomFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingRoomFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
