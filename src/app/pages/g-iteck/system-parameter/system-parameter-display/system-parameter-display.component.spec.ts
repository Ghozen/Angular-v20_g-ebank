import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemParameterDisplayComponent } from './system-parameter-display.component';

describe('SystemParameterDisplayComponent', () => {
  let component: SystemParameterDisplayComponent;
  let fixture: ComponentFixture<SystemParameterDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemParameterDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SystemParameterDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
