import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Datetask } from './datetask';

describe('Datetask', () => {
  let component: Datetask;
  let fixture: ComponentFixture<Datetask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Datetask]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Datetask);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
