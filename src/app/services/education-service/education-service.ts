import { computed, Service } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Education } from '../../models/education';
import { ongoingFirstThenRecent } from '../../utils/sort-by-date';

@Service()
export class EducationService {
    private readonly _educationResource = httpResource<Education[]>(() => ({ url: '/data/education.json' }));

    public readonly educationResource = this._educationResource.asReadonly();

    private readonly education = computed(() =>
        this._educationResource.hasValue() ? this._educationResource.value() : []);

    /** Degrees, ongoing first, then the most recent first. */
    public readonly degrees = computed(() =>
        this.education().filter(item => item.kind === 'degree').sort(ongoingFirstThenRecent));

    /** Certifications, most recent first. */
    public readonly certifications = computed(() =>
        this.education().filter(item => item.kind === 'certification').sort(ongoingFirstThenRecent));

    reload(): void {
        this._educationResource.reload();
    }
}
