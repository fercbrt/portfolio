import { Component, inject, signal, viewChild } from '@angular/core';
import { Contact } from '../../models/contact';
import { email, form, FormField, FormRoot, minLength, required } from '@angular/forms/signals';
import { Section } from '../../components/section/section';
import { FieldErrors } from '../../components/field-errors/field-errors';
import { ContactService } from '../../services/contact-service/contact-service';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorMessage } from '../../components/error-message/error-message';
import { Turnstile } from '../../components/turnstile/turnstile';

@Component({
  imports: [FormField, Section, FormRoot, FieldErrors, ErrorMessage, Turnstile],
  selector: 'app-contact-page',
  styleUrl: './contact-page.css',
  templateUrl: './contact-page.html',
})
export class ContactPage {

  private readonly contactService = inject(ContactService);

  // `website` is the honeypot: a hidden field that only bots fill in.
  private readonly initialValues: Contact & { website: string } = {
    name: '', email: '', message: '', website: ''
  };

  private readonly contactData = signal({ ...this.initialValues });

  private readonly turnstile = viewChild<Turnstile>('turnstile');
  protected readonly turnstileToken = signal('');
  
  protected readonly submitted = signal(false);

  protected readonly contactForm = form(this.contactData, (schemaPath) => {
    required(schemaPath.name, { message: $localize`:@@contact.error.nameRequired:Name is required` });
    required(schemaPath.email, { message: $localize`:@@contact.error.emailRequired:Email is required` });
    email(schemaPath.email, { message: $localize`:@@contact.error.emailInvalid:Enter a valid email address` });
    required(schemaPath.message, { message: $localize`:@@contact.error.messageRequired:Message is required` });
    minLength(schemaPath.message, 5, { message: $localize`:@@contact.error.messageMinLength:Message length must be at least 5 characters` });
  },
  {
    submission: {
      action: async (f) => {
        this.submitted.set(false);
        const turnstileToken = this.turnstileToken();
        if (turnstileToken === '') {
          return { kind: 'serverError', message: $localize`:@@contact.error.verificationMissing:Please complete the verification below the form.` };
        }
        try {
          await this.contactService.send({ ...f().value(), turnstileToken });
          this.submitted.set(true);
          f().reset({ ...this.initialValues });
          return;
        } catch (error) {
          const status = error instanceof HttpErrorResponse ? error.status : 0;
          const code = error instanceof HttpErrorResponse ? error.error?.error : undefined;
          return { kind: 'serverError', message: this.errorMessage(status, code) };
        } finally {
          // Each Turnstile token can be used only once.
          this.turnstile()?.reset();
        }
      }
    }
  });

  private errorMessage(status: number, code?: string): string {
    if (code === 'captcha_failed') return $localize`:@@contact.error.verificationFailed:The verification failed. Please try again.`;
    switch (status) {
      case 400: return $localize`:@@contact.error.invalid:Some fields are invalid. Please review them.`;
      case 429: return $localize`:@@contact.error.tooMany:Too many messages. Please try again later.`;
      case 403: return $localize`:@@contact.error.forbidden:You can't send messages right now. Contact me on LinkedIn.`;
      default: return $localize`:@@contact.error.network:Could not send your message. Check your connection and try again.`;
    }
  }
}
