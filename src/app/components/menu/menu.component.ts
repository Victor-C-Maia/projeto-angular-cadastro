import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  usuarioAtual = 'Lucas';

  constructor(private router: Router, private auth: AuthService) {}

  sair() {
    console.log('Logout realizado.');
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  abrirConfiguracoes() {
    this.router.navigate(['/menu/configuracoes'], { state: { usuario: this.usuarioAtual, nivel: 'admin' } });
  }

  verListaFuncionarios() {
    this.router.navigate(['/menu/listafuncionarios']);
  }

  adicionarFuncionario() {
    this.router.navigate(['/menu/cadastrofuncionario']);
  }

  modificarFuncionario() {
    this.router.navigate(['/menu/listafuncionarios']);
  }
}
