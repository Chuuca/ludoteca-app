import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CamaraService } from '../../services/camara.service';

@Component({
  selector: 'app-camara',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './camara.html',
  styleUrls: ['./camara.css']
})
export class CamaraComponent implements OnInit {

  camaraUrl: string = '';
  cargando: boolean = true;

  constructor(private camaraService: CamaraService) {}

 async ngOnInit() {
  const url = await this.camaraService.getUrl();
  this.camaraUrl = url || '';
  this.cargando = false;
}

  recargar() {
    const url = this.camaraUrl;
    this.camaraUrl = '';
    setTimeout(() => this.camaraUrl = url, 100);
  }
}