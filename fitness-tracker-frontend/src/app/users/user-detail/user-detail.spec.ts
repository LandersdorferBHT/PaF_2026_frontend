import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetailComponent } from './user-detail';

describe('UserDetail Component', () => {
  let component: UserDetailComponent;
  let fixture: ComponentFixture<UserDetailComponent>;

  /**
   * Prepares the testing module before each test.
   * Configures the component to be tested in an isolated environment.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDetailComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  /** Basic test case to verify that the component is correctly instantiated. */
  it('should create the component instance', () => {
    expect(component).toBeTruthy();
  });
});
