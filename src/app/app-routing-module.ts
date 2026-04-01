import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutShell } from './core/layout-shell/layout-shell';

const routes: Routes = [
  {
    path: '',
    component: LayoutShell,
    children: [
      {
        path: '',
        loadChildren: () => import('./features/home/home-module').then((module) => module.HomeModule),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
