import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PdfStatementEditComponent } from './pdf-statement-edit.component';

describe('PdfStatementEditComponent', () => {
  let component: PdfStatementEditComponent;
  let fixture: ComponentFixture<PdfStatementEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PdfStatementEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PdfStatementEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
