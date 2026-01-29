import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BranchesManagementComponent } from './branches-management.component';

describe('BranchesManagementComponent', () => {
  let component: BranchesManagementComponent;
  let fixture: ComponentFixture<BranchesManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BranchesManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BranchesManagementComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
