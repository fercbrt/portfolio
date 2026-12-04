import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArrowTopRightOnSquareIcon } from './arrow-top-right-on-square-icon';

describe('ArrowTopRightOnSquareIcon', () => {
  let component: ArrowTopRightOnSquareIcon;
  let fixture: ComponentFixture<ArrowTopRightOnSquareIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArrowTopRightOnSquareIcon],
    }).compileComponents();

    fixture = TestBed.createComponent(ArrowTopRightOnSquareIcon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
