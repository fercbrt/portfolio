import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppTitleStrategy } from './app-title-strategy';
import { ProfileService } from './services/profile-service/profile-service';

@Component({ template: '' })
class DummyPage {}

describe('AppTitleStrategy', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: DummyPage },
          { path: 'projects', component: DummyPage, title: 'Projects' },
        ]),
        { provide: TitleStrategy, useExisting: AppTitleStrategy },
        { provide: ProfileService, useValue: { name: 'Ada Lovelace', role: 'Engineer' } },
      ],
    });
  });

  it('should suffix the route title with the owner name', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/projects');

    expect(TestBed.inject(Title).getTitle()).toBe('Projects · Ada Lovelace');
  });

  it('should use "name · role" for routes without a title', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');

    expect(TestBed.inject(Title).getTitle()).toBe('Ada Lovelace · Engineer');
  });

  it('should format any page title the same way', () => {
    const strategy = TestBed.inject(AppTitleStrategy);

    expect(strategy.format('Angular | Experience')).toBe('Angular | Experience · Ada Lovelace');
    expect(strategy.format()).toBe('Ada Lovelace · Engineer');
  });
});
