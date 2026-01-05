import { Component } from '@angular/core';
import { Sistema } from 'src/app/Model/Sistema';
import { ServicioService } from 'src/app/Service/servicio.service';

@Component({
  selector: 'app-mostrar',
  templateUrl: './mostrar.component.html',
  styleUrls: ['./mostrar.component.css']
})
export class MostrarComponent {
  constructor(private servicio:ServicioService){}

  registroBd:Sistema[];

  ngOnInit(){
    this.servicio.mostrarRegistros().subscribe(data=>{
      this.registroBd=data;
    })
  }
}