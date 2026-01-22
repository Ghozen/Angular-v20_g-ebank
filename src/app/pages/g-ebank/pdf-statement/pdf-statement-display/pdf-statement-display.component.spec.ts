import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PdfStatementDisplayComponent } from './pdf-statement-display.component';

describe('PdfStatementDisplayComponent', () => {
  let component: PdfStatementDisplayComponent;
  let fixture: ComponentFixture<PdfStatementDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PdfStatementDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PdfStatementDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
