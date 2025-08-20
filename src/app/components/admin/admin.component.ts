import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  usuario: any;
  nivel: string | undefined;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.usuario = history.state.usuario;
    this.nivel = history.state.nivel;

    if (this.nivel !== 'admin') {
      console.log('Acesso restrito. Apenas administradores podem entrar.');
      this.router.navigate(['/menu']);
    }
  }

  irParaConfiguracoes() {
    this.router.navigate(['/menu/configuracoes']);
  }

  irParaListaFuncionarios() {
    this.router.navigate(['/menu/listafuncionarios']);
  }
}
