import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignCardHeaderComponent } from './sign-card-header.component';

describe('SignCardHeaderComponent', () => {
  let component: SignCardHeaderComponent;
  let fixture: ComponentFixture<SignCardHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignCardHeaderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignCardHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
