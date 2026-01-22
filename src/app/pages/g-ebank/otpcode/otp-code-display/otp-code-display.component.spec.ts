import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtpCodeDisplayComponent } from './otp-code-display.component';

describe('OtpCodeDisplayComponent', () => {
  let component: OtpCodeDisplayComponent;
  let fixture: ComponentFixture<OtpCodeDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OtpCodeDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OtpCodeDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
