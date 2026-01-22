import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditLogEditComponent } from './audit-log-edit.component';

describe('AuditLogEditComponent', () => {
  let component: AuditLogEditComponent;
  let fixture: ComponentFixture<AuditLogEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditLogEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuditLogEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
