import { NavItem } from '../models/nav-item.model';

export const APP_NAME = 'CareerOS';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
  { label: 'Profile', icon: 'person', route: '/profile' },
  { label: 'Career Assessment', icon: 'quiz', route: '/career-assessment' },
  { label: 'Career Roadmap', icon: 'route', route: '/career-roadmap' },
  { label: 'Skills', icon: 'psychology', route: '/skills' },
  { label: 'Learning Path', icon: 'school', route: '/learning-path' },
  { label: 'Jobs', icon: 'work', route: '/jobs' },
  { label: 'Resume Builder', icon: 'description', route: '/resume-builder' },
  {
    label: 'Interview Prep',
    icon: 'record_voice_over',
    route: '/interview-preparation'
  },
  { label: 'Goals', icon: 'flag', route: '/goals' },
  { label: 'Notifications', icon: 'notifications', route: '/notifications' },
  { label: 'Settings', icon: 'settings', route: '/settings' },
  {
    label: 'Administration',
    icon: 'admin_panel_settings',
    route: '/administration'
  }
];
