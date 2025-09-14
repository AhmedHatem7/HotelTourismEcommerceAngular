import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitorlayoutComponent } from './visitorlayout.component';

describe('VisitorlayoutComponent', () => {
  let component: VisitorlayoutComponent;
  let fixture: ComponentFixture<VisitorlayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisitorlayoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisitorlayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
