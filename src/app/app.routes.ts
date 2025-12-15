import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/generator/generator').then(m => m.GeneratorComponent)
    }
];
