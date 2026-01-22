import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RefreshTokenDisplayComponent } from './refresh-token-display.component';

describe('RefreshTokenDisplayComponent', () => {
  let component: RefreshTokenDisplayComponent;
  let fixture: ComponentFixture<RefreshTokenDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RefreshTokenDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RefreshTokenDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
