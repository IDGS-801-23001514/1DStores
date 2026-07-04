import { Component, ViewChild, ElementRef } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-cabecera-component',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './cabecera-component.html',
  styleUrl: './cabecera-component.css',
})
export class CabeceraComponent {
  menuItems = [
  { label: 'Inicio', link: '/home' },
  { label: 'Catalogo', link: '/catalogo' }
];

  @ViewChild('miSeccion', { static: false }) seccion!: ElementRef;

  bajarSeccion() {
    this.seccion.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}
