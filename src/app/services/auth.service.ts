import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private usuarioAtual: any = null;

  login(nome: string, senha: string): boolean {
    if (nome.trim() && senha.trim()) {
      this.usuarioAtual = { nome, papel: 'admin' };
      return true;
    }
    return false;
  }

  logout() {
    this.usuarioAtual = null;
  }

  estaAutenticado(): boolean {
    return !!this.usuarioAtual;
  }

  possuiPapel(papel: string): boolean {
    return this.usuarioAtual?.papel === papel;
  }
}
