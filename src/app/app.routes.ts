import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { Home } from './home/home';
import { CatalogoProductos } from './catalogo-productos/catalogo-productos';
import { FooterComponent } from './components/footer-component/footer-component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'catalogo', component: CatalogoProductos }
];

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)]
};
