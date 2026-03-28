import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressEntriesComponent } from './progress-entries';

describe('ProgressEntries Component', () => {
  let component: ProgressEntriesComponent;
  let fixture: ComponentFixture<ProgressEntriesComponent>;

  /**
   * Prepares the testing module before each test.
   * Configures the component to be tested in an isolated environment.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressEntriesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgressEntriesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  /** Basic test case to verify that the component is correctly instantiated. */
  it('should create the component instance', () => {
    expect(component).toBeTruthy();
  });
});
