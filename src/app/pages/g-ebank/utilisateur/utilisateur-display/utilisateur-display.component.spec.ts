import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UtilisateurDisplayComponent } from './utilisateur-display.component';

describe('UtilisateurDisplayComponent', () => {
  let component: UtilisateurDisplayComponent;
  let fixture: ComponentFixture<UtilisateurDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UtilisateurDisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UtilisateurDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
