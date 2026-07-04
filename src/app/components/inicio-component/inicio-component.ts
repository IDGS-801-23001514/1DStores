import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-inicio-component',
  imports: [CommonModule],
  templateUrl: './inicio-component.html',
  styleUrl: './inicio-component.css',
})
export class InicioComponent implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  products: Producto[] = [];

  ngOnInit(): void {
    this.obtenerProductos();
  }

  obtenerProductos() {
    this.http.get<Producto[]>('http://localhost:5256/api/productos/lista').subscribe({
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
