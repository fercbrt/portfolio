export interface Contact {
    name: string;
    email: string;
    message: string;
}

/** Body of POST /contact in contact-bot: the contact plus the anti-spam fields. */
export interface ContactRequest extends Contact {
    /** Honeypot: hidden from people, must stay empty. */
    website: string;
    /** Token from the Cloudflare Turnstile widget. */
    turnstileToken: string;
}
