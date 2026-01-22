import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtpCodeEditComponent } from './otp-code-edit.component';

describe('OtpCodeEditComponent', () => {
  let component: OtpCodeEditComponent;
  let fixture: ComponentFixture<OtpCodeEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OtpCodeEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OtpCodeEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
