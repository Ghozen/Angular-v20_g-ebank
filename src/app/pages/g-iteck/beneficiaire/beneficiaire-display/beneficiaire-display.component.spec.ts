import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeneficiaireDisplayComponent } from './beneficiaire-display.component';

describe('BeneficiaireDisplayComponent', () => {
  let component: BeneficiaireDisplayComponent;
  let fixture: ComponentFixture<BeneficiaireDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeneficiaireDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeneficiaireDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
