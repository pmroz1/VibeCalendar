import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyInput } from './daily-input';

describe('DailyInput', () => {
  let component: DailyInput;
  let fixture: ComponentFixture<DailyInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
