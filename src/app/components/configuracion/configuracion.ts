import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CamaraService } from '../../services/camara.service';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './configuracion.html',
  styleUrls: ['./configuracion.css']
})
export class ConfiguracionComponent {

  password: string = '';
  nuevaUrl: string = '';
  autenticado: boolean = false;
  mensaje: string = '';
  readonly PASSWORD_CORRECTA = 'integra123';

  constructor(private camaraService: CamaraService) {}

  verificarPassword() {
    if (this.password === this.PASSWORD_CORRECTA) {
      this.autenticado = true;
      this.cargarUrl();
    } else {
      this.mensaje = '❌ Contraseña incorrecta';
    }
  }

  async cargarUrl() {
    this.nuevaUrl = await this.camaraService.getUrl();
  }

  async guardarUrl() {
    await this.camaraService.setUrl(this.nuevaUrl);
    this.mensaje = '✅ URL guardada correctamente';
  }

  cerrar() {
    this.autenticado = false;
    this.password = '';
    this.mensaje = '';
  }
}