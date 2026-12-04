import { ComponentFixture, DeferBlockBehavior, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { ContactPage } from './contact-page';
import { ContactService } from '../../services/contact-service/contact-service';

describe('ContactPage', () => {
  let component: ContactPage;
  let fixture: ComponentFixture<ContactPage>;
  let send: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    send = vi.fn().mockResolvedValue(undefined);
    await TestBed.configureTestingModule({
      imports: [ContactPage],
      providers: [{ provide: ContactService, useValue: { send } }],
      // Keep @defer blocks on their placeholder: the Turnstile widget needs Cloudflare's
      // script, and `on viewport` needs IntersectionObserver, which jsdom lacks.
      // The tests set the token signal directly instead.
      deferBlockBehavior: DeferBlockBehavior.Manual,
    }).compileComponents();

    fixture = TestBed.createComponent(ContactPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  function element<T extends HTMLElement>(selector: string): T {
    return fixture.nativeElement.querySelector(selector) as T;
  }

  function type(selector: string, value: string): void {
    const input = element<HTMLInputElement | HTMLTextAreaElement>(selector);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  async function fillAndSubmit(): Promise<void> {
    type('#name', 'Ana');
    type('#email', 'ana@example.com');
    type('#message', 'Hello there');
    element<HTMLFormElement>('form').dispatchEvent(new Event('submit'));
    await fixture.whenStable();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should hide the honeypot field from people and keyboard navigation', () => {
    const honeypot = element<HTMLInputElement>('#website');
    expect(honeypot.tabIndex).toBe(-1);
    expect(honeypot.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('should not send until the verification is completed', async () => {
    await fillAndSubmit();
    expect(send).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain('Please complete the verification');
  });

  it('should send the contact with the honeypot and the Turnstile token', async () => {
    component['turnstileToken'].set('test-token');
    await fillAndSubmit();
    expect(send).toHaveBeenCalledWith({
      name: 'Ana',
      email: 'ana@example.com',
      message: 'Hello there',
      website: '',
      turnstileToken: 'test-token',
    });
  });

  it('should explain a failed verification', async () => {
    send.mockRejectedValue(
      new HttpErrorResponse({ status: 400, error: { ok: false, error: 'captcha_failed' } }),
    );
    component['turnstileToken'].set('test-token');
    await fillAndSubmit();
    expect(fixture.nativeElement.textContent).toContain('The verification failed');
  });
});
