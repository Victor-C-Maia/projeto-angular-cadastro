import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  usuario = '';
  senha = '';

  constructor(private auth: AuthService, private router: Router) {}

  entrar() {
    if (this.auth.login(this.usuario, this.senha)) {
      console.log('Login realizado com sucesso:', this.usuario);
      this.router.navigate(['/menu']);
    } else {
      alert('Por favor, preencha os campos de usuário e senha.');
      console.log('Falha no login. Campos obrigatórios não preenchidos.');
    }
  }
}
