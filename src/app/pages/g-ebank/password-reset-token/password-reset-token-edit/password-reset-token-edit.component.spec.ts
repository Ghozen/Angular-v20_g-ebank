import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordResetTokenEditComponent } from './password-reset-token-edit.component';

describe('PasswordResetTokenEditComponent', () => {
  let component: PasswordResetTokenEditComponent;
  let fixture: ComponentFixture<PasswordResetTokenEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordResetTokenEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasswordResetTokenEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
