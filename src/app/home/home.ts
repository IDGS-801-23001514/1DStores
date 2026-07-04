import { Component } from '@angular/core';
import { CabeceraComponent } from '../components/cabecera-component/cabecera-component';
import { InicioComponent } from '../components/inicio-component/inicio-component';
import { FooterComponent } from '../components/footer-component/footer-component';

@Component({
  selector: 'app-home',
  imports: [CabeceraComponent, InicioComponent, FooterComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
