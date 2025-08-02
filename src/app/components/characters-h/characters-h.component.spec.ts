import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharactersHComponent } from './characters-h.component';

describe('CharactersHComponent', () => {
  let component: CharactersHComponent;
  let fixture: ComponentFixture<CharactersHComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharactersHComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharactersHComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
