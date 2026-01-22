import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteDisplayComponent } from './compte-display.component';

describe('CompteDisplayComponent', () => {
  let component: CompteDisplayComponent;
  let fixture: ComponentFixture<CompteDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompteDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompteDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
