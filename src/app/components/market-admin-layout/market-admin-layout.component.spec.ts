import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketAdminLayoutComponent } from './market-admin-layout.component';

describe('MarketAdminLayoutComponent', () => {
  let component: MarketAdminLayoutComponent;
  let fixture: ComponentFixture<MarketAdminLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarketAdminLayoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarketAdminLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
