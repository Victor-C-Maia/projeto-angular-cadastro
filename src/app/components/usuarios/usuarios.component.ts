import { Component } from '@angular/core';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent {
  listaUsuarios = ['João', 'Maria', 'Pedro'];

  constructor() {}

  adicionarUsuario(nome: string) {
    if (nome) {
      this.listaUsuarios.push(nome);
      console.log('Usuário adicionado:', nome);
    }
  }
}
