import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Profile } from './components/profile/profile';
import { Products } from './components/products/products';
import { ProductDetails } from './components/product-details/product-details';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'dashboard', component: Dashboard , canActivate: [authGuard]},
    { path: 'profile', component: Profile , canActivate: [authGuard]},
    { path: 'products', component: Products , canActivate: [authGuard]},
    { path: 'products/:id', component: ProductDetails , canActivate: [authGuard]},
    { path: '**', redirectTo: 'login' }
];
