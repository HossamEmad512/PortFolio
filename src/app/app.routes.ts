import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Services } from './components/services/services';
import { Contact } from './components/contact/contact';
import { Projects } from './components/projects/projects';
import { Skills } from './components/skills/skills';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'skills', component: Skills },
  { path: 'services', component: Services },
  { path: 'contact', component: Contact },
  { path: 'projects', component: Projects },
];
