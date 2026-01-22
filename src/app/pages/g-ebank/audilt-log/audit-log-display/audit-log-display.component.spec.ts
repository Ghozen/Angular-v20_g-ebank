import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditLogDisplayComponent } from './audit-log-display.component';

describe('AuditLogDisplayComponent', () => {
  let component: AuditLogDisplayComponent;
  let fixture: ComponentFixture<AuditLogDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditLogDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuditLogDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
