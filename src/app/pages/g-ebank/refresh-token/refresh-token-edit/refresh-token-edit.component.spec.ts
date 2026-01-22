import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RefreshTokenEditComponent } from './refresh-token-edit.component';

describe('RefreshTokenEditComponent', () => {
  let component: RefreshTokenEditComponent;
  let fixture: ComponentFixture<RefreshTokenEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RefreshTokenEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RefreshTokenEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
