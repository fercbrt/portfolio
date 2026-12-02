import { HttpClient } from '@angular/common/http';
import { inject, isDevMode, Service } from '@angular/core';
import { ContactRequest } from '../../models/contact';
import { firstValueFrom } from 'rxjs';

@Service()
export class ContactService {
    private readonly http = inject(HttpClient);

    // `ng serve` talks to `wrangler dev`; production builds to the deployed Worker.
    private readonly apiUrl = isDevMode()
        ? 'http://localhost:8787/contact'
        : 'https://contact.fercbrt.es/contact';

    send(request: ContactRequest): Promise<void> {
        return firstValueFrom(this.http.post<void>(this.apiUrl, request));
    }
}
