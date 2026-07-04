import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-listado-productos-component',
  imports: [CommonModule],
  templateUrl: './listado-productos-component.html',
  styleUrl: './listado-productos-component.css',
})
export class ListadoProductosComponent {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  products: Producto[] = [];

  ngOnInit(): void {
    this.obtenerProductos();
  }

  obtenerProductos() {
    this.http.get<Producto[]>('http://localhost:5256/api/productos/catalogo').subscribe({
      next: (data) => {
        console.log(data);
        this.products = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al obtener los productos:', error);
      }
    });
  }
}
