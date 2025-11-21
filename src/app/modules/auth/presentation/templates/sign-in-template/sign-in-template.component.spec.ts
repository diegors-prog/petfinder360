import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignInTemplateComponent } from './sign-in-template.component';

describe('SignInTemplateComponent', () => {
  let component: SignInTemplateComponent;
  let fixture: ComponentFixture<SignInTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignInTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignInTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
