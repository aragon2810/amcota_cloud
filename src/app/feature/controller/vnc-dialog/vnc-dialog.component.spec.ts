import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevicesDialogComponent } from './vnc-dialog.component';

describe('DevicesDialogComponent', () => {
  let component: DevicesDialogComponent;
  let fixture: ComponentFixture<DevicesDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DevicesDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DevicesDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
