import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { StudentList } from './components/student-list/student-list';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard
  },
  {
    path: 'students',
    component: StudentList
  },
  {
    path: '**',
    redirectTo: ''
  }
];
