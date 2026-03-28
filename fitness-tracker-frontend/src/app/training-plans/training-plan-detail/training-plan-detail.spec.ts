import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainingPlanDetailComponent } from './training-plan-detail';

describe('TrainingPlanDetail Component', () => {
  let component: TrainingPlanDetailComponent;
  let fixture: ComponentFixture<TrainingPlanDetailComponent>;

  /**
   * Prepares the testing module before each test.
   * Configures the component to be tested in an isolated environment.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainingPlanDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainingPlanDetailComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  /** Basic test case to verify that the component is correctly instantiated. */
  it('should create the component instance', () => {
    expect(component).toBeTruthy();
  });
});
