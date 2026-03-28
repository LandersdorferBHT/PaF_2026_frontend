import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Exercises } from './exercises';

describe('Exercises Component', () => {
  let component: Exercises;
  let fixture: ComponentFixture<Exercises>;

  /**
   * Prepares the testing module before each test.
   * Configures the component to be tested in an isolated environment.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exercises]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Exercises);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  /** Basic test case to verify that the component is correctly instantiated. */
  it('should create the component instance', () => {
    expect(component).toBeTruthy();
  });
});
