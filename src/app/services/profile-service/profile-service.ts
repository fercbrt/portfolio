import { Service } from '@angular/core';

@Service()
export class ProfileService {
    public readonly name: string = 'Fernando Calvino Balonero';
    public readonly role: string = $localize`:Job title under the name in the header@@profile.role:Software Engineer`;
    public readonly githubUsername: string = 'fercbrt';
}
