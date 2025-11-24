import {Routes} from '@angular/router';
import {MainLayout} from './layout/main-layout/main-layout';
import {Dashboard} from './pages/dashboard/dashboard';
import {Login} from './auth/login/login';
import {loginGuard} from './guards/login-guard';
import {authGuard} from './guards/auth-guard';
import {CategoriaList} from './pages/producto/categoria-list/categoria-list';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
    canActivate: [loginGuard],
  },

  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',

      },
      {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [authGuard,],
      },
      {
        path: 'categoria/lista',
        component: CategoriaList,
        canActivate: [authGuard,],
      },

    ]
  }
];
