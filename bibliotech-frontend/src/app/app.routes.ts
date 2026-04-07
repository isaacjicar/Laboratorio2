import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/pages/login/login';
import { DashboardComponent } from './features/dashboard/pages/dashboard/dashboard';
import { UserDashboardComponent } from './features/user/pages/user-dashboard/user-dashboard';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'usuario', component: UserDashboardComponent }
];