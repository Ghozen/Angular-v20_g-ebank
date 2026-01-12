import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteEditComponent } from './compte-edit.component';

describe('CompteEditComponent', () => {
  let component: CompteEditComponent;
  let fixture: ComponentFixture<CompteEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompteEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompteEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
