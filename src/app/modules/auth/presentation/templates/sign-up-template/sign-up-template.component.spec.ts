import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignUpTemplateComponent } from './sign-up-template.component';

describe('SignUpTemplateComponent', () => {
  let component: SignUpTemplateComponent;
  let fixture: ComponentFixture<SignUpTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignUpTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignUpTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
