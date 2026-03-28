import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingPlansComponent } from './training-plans';

describe('TrainingPlans Component', () => {
  let component: TrainingPlansComponent;
  let fixture: ComponentFixture<TrainingPlansComponent>;

  /**
   * Prepares the testing module before each test.
   * Configures the component to be tested in an isolated environment.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainingPlansComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainingPlansComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  /** Basic test case to verify that the component is correctly instantiated. */
  it('should create the component instance', () => {
    expect(component).toBeTruthy();
  });
});
