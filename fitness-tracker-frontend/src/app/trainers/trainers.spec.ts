import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainersComponent } from './trainers';

describe('Trainers Component', () => {
  let component: TrainersComponent;
  let fixture: ComponentFixture<TrainersComponent>;

  /**
   * Prepares the testing module before each test.
   * Configures the component to be tested in an isolated environment.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrainersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrainersComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  /** Basic test case to verify that the component is correctly instantiated. */
  it('should create the component instance', () => {
    expect(component).toBeTruthy();
  });
});
