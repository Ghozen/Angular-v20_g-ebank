import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemParameterEditComponent } from './system-parameter-edit.component';

describe('SystemParameterEditComponent', () => {
  let component: SystemParameterEditComponent;
  let fixture: ComponentFixture<SystemParameterEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemParameterEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SystemParameterEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
