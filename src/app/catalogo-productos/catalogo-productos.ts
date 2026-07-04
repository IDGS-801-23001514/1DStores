import { Component } from '@angular/core';
import { CabeceraComponent } from '../components/cabecera-component/cabecera-component';
import { FooterComponent } from '../components/footer-component/footer-component';
import { BuscadorComponent } from '../components/buscador-component/buscador-component';

@Component({
  selector: 'app-catalogo-productos',
  imports: [FooterComponent, CabeceraComponent, BuscadorComponent],
  templateUrl: './catalogo-productos.html',
  styleUrl: './catalogo-productos.css',
})
export class CatalogoProductos {}
