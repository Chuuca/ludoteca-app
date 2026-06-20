import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header';
import { CamaraComponent } from './components/camara/camara';
import { ConfiguracionComponent } from './components/configuracion/configuracion';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    CamaraComponent,
    ConfiguracionComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  tabActivo: string = 'camara';

  setTab(tab: string) {
    this.tabActivo = tab;
  }
}