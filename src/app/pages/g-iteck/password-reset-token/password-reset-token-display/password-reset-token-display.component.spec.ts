import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PasswordResetTokenDisplayComponent } from './password-reset-token-display.component';

describe('PasswordResetTokenDisplayComponent', () => {
  let component: PasswordResetTokenDisplayComponent;
  let fixture: ComponentFixture<PasswordResetTokenDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordResetTokenDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PasswordResetTokenDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
