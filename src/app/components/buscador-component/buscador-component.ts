import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Producto } from '../../models/producto';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-buscador-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './buscador-component.html',
  styleUrl: './buscador-component.css',
})
export class BuscadorComponent implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  productos: Producto[] = [];
  categorias: Categoria[] = [];

  textoBusqueda: string = '';
  categoriaSeleccionada: number | null = null;

  ngOnInit(): void {
    this.obtenerProductos();
    this.obtenerCategorias();
  }

  obtenerProductos() {
    this.http.get<Producto[]>('http://localhost:5256/api/productos/catalogo').subscribe({
      next: (data) => {
        this.productos = data;
        this.cdr.detectChanges();
      },
      error: (error) => console.error(error)
    });
  }

  obtenerCategorias() {
    this.http.get<Categoria[]>('http://localhost:5256/api/categorias/lista').subscribe({
      next: (data) => {
        this.categorias = data;
        this.cdr.detectChanges();
      },
      error: (error) => console.error(error)
    });
  }

  seleccionarCategoria(idCategoria: number | null) {
    this.categoriaSeleccionada = idCategoria;
  }

  get productosFiltrados() {
    return this.productos.filter(producto => {
      const coincideNombre = producto.nombre
        .toLowerCase()
        .includes(this.textoBusqueda.toLowerCase());

      const coincideCategoria =
        this.categoriaSeleccionada === null ||
        producto.idCategoria === this.categoriaSeleccionada;

      return coincideNombre && coincideCategoria;
    });
  }
}
