import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { form, required } from '@angular/forms/signals';
import { FieldErrors } from './field-errors';

describe('FieldErrors', () => {
  let fixture: ComponentFixture<FieldErrors>;
  const model = signal({ name: '' });
  let testForm: ReturnType<typeof createForm>;

  function createForm() {
    return form(model, (path) => required(path.name, { message: 'Name is required' }));
  }

  beforeEach(async () => {
    model.set({ name: '' });
    await TestBed.configureTestingModule({
      imports: [FieldErrors],
    }).compileComponents();

    testForm = TestBed.runInInjectionContext(createForm);

    fixture = TestBed.createComponent(FieldErrors);
    fixture.componentRef.setInput('field', testForm.name);
    fixture.componentRef.setInput('errorsId', 'name-errors');
    await fixture.whenStable();
  });

  function errorList(): HTMLUListElement | null {
    return fixture.nativeElement.querySelector('ul');
  }

  it('should not show errors before the field is touched', () => {
    expect(errorList()).toBeNull();
  });

  it('should list the errors of a touched, invalid field with the given id', async () => {
    testForm.name().markAsTouched();
    await fixture.whenStable();

    expect(errorList()?.id).toBe('name-errors');
    expect(errorList()?.textContent).toContain('Name is required');
  });

  it('should hide the errors once the field becomes valid', async () => {
    testForm.name().markAsTouched();
    await fixture.whenStable();

    model.set({ name: 'Ada' });
    await fixture.whenStable();

    expect(errorList()).toBeNull();
  });
});
