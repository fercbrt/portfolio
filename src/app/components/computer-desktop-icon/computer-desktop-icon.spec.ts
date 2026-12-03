import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComputerDesktopIcon } from './computer-desktop-icon';

describe('ComputerDesktopIcon', () => {
  let component: ComputerDesktopIcon;
  let fixture: ComponentFixture<ComputerDesktopIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComputerDesktopIcon],
    }).compileComponents();

    fixture = TestBed.createComponent(ComputerDesktopIcon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
