import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/authentication/login-page.component').then(
        (m) => m.LoginPageComponent
      ),
    title: 'CareerOS | Login'
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/authentication/register-page.component').then(
        (m) => m.RegisterPageComponent
      ),
    title: 'CareerOS | Register'
  },
  {
    path: 'forgot-password',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/authentication/forgot-password-page.component').then(
        (m) => m.ForgotPasswordPageComponent
      ),
    title: 'CareerOS | Forgot Password'
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layout/main-layout/main-layout.component').then(
        (m) => m.MainLayoutComponent
      ),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard-page.component').then(
            (m) => m.DashboardPageComponent
          ),
        title: 'CareerOS | Dashboard'
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/profile/profile-page.component').then(
            (m) => m.ProfilePageComponent
          ),
        title: 'CareerOS | Profile'
      },
      {
        path: 'career-assessment',
        loadComponent: () =>
          import('./features/career-assessment/career-assessment-page.component').then(
            (m) => m.CareerAssessmentPageComponent
          ),
        title: 'CareerOS | Career Assessment'
      },
      {
        path: 'career-roadmap',
        loadComponent: () =>
          import('./features/career-roadmap/career-roadmap-page.component').then(
            (m) => m.CareerRoadmapPageComponent
          ),
        title: 'CareerOS | Career Roadmap'
      },
      {
        path: 'skills',
        loadComponent: () =>
          import('./features/skills/skills-page.component').then(
            (m) => m.SkillsPageComponent
          ),
        title: 'CareerOS | Skills'
      },
      {
        path: 'learning-path',
        loadComponent: () =>
          import('./features/learning-path/learning-path-page.component').then(
            (m) => m.LearningPathPageComponent
          ),
        title: 'CareerOS | Learning Path'
      },
      {
        path: 'jobs',
        loadComponent: () =>
          import('./features/jobs/jobs-page.component').then(
            (m) => m.JobsPageComponent
          ),
        title: 'CareerOS | Jobs'
      },
      {
        path: 'resume-builder',
        loadComponent: () =>
          import('./features/resume-builder/resume-builder-page.component').then(
            (m) => m.ResumeBuilderPageComponent
          ),
        title: 'CareerOS | Resume Builder'
      },
      {
        path: 'interview-preparation',
        loadComponent: () =>
          import(
            './features/interview-preparation/interview-preparation-page.component'
          ).then((m) => m.InterviewPreparationPageComponent),
        title: 'CareerOS | Interview Preparation'
      },
      {
        path: 'goals',
        loadComponent: () =>
          import('./features/goals/goals-page.component').then(
            (m) => m.GoalsPageComponent
          ),
        title: 'CareerOS | Goals'
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./features/notifications/notifications-page.component').then(
            (m) => m.NotificationsPageComponent
          ),
        title: 'CareerOS | Notifications'
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/settings-page.component').then(
            (m) => m.SettingsPageComponent
          ),
        title: 'CareerOS | Settings'
      },
      {
        path: 'administration',
        canActivate: [roleGuard],
        data: { roles: ['SUPER_ADMIN', 'ADMIN', 'ORG_ADMIN', 'COLLEGE_ADMIN'] },
        loadComponent: () =>
          import('./features/administration/administration-page.component').then(
            (m) => m.AdministrationPageComponent
          ),
        title: 'CareerOS | Administration'
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
