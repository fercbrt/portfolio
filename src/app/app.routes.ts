import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { experienceExistsGuard } from './guards/experience-exists-guard';
import { projectExistsGuard } from './guards/project-exists-guard';
import { projectTitleResolver } from './resolvers/project-title-resolver';

export const routes: Routes = [
    {
        path: '',
        component: HomePage
    },
    {
        path: 'experience',
        title: $localize`:Page title@@title.experience:Experience`,
        loadComponent:() => import('./pages/experience-page/experience-page').then(m => m.ExperiencePage),
    },
    {
        path: 'experience/:id',
        title: $localize`:Page title@@title.experience:Experience`,
        canMatch: [experienceExistsGuard],
        loadComponent: () => import('./pages/experience-detail-page/experience-detail-page').then(m => m.ExperienceDetailPage),
    },
    {
        path: 'education',
        title: $localize`:Page title@@title.education:Education`,
        loadComponent: () => import('./pages/education-page/education-page').then(m => m.EducationPage),
    },
    {
        path: 'projects',
        title: $localize`:Page title@@title.projects:Projects`,
        loadComponent: () => import('./pages/projects-page/projects-page').then(m => m.ProjectsPage),
    },
    {
        path: 'projects/:slug',
        title: projectTitleResolver,
        canMatch: [projectExistsGuard],
        loadComponent: () => import('./pages/project-detail-page/project-detail-page').then(m => m.ProjectDetailPage),
    },
    {
        path: 'contact',
        title: $localize`:Page title@@title.contact:Contact`,
        loadComponent: () => import('./pages/contact-page/contact-page').then(m => m.ContactPage),
    },
    {
        path: '**',
        title: $localize`:Page title@@title.notFound:Page not found`,
        loadComponent: () => import('./pages/not-found-page/not-found-page').then(m => m.NotFoundPage),
    }
];
