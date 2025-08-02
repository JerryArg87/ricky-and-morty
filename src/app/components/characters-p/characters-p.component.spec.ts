import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharactersPComponent } from './characters-p.component';

describe('CharactersPComponent', () => {
  let component: CharactersPComponent;
  let fixture: ComponentFixture<CharactersPComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharactersPComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharactersPComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
