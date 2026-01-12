import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankingLanding } from './banking-landing';

describe('BankingLanding', () => {
  let component: BankingLanding;
  let fixture: ComponentFixture<BankingLanding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankingLanding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankingLanding);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
