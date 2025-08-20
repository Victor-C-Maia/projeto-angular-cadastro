import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { MenuComponent } from './components/menu/menu.component';
import { ConfiguracoesComponent } from './components/configuracoes/configuracoes.component';
import { ListaFuncionariosComponent } from './components/lista-funcionarios/lista-funcionarios.component';
import { ProfileComponent } from './components/profile/profile.component';
import { CadastroFuncionario } from './components/cadastro-funcionario/cadastro-funcionario.component';
import { AtualizarFuncionarioComponent } from './components/atualizar-funcionario/atualizar-funcionario.component';
// import { AuthGuard } from './guard/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'menu', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'menu',
    component: MenuComponent,
    children: [
      { path: 'configuracoes', component: ConfiguracoesComponent },
      // sem AuthGuard:
      { path: 'listafuncionarios', component: ListaFuncionariosComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'cadastrofuncionario', component: CadastroFuncionario },
      { path: 'atualizarfuncionario/:id', component: AtualizarFuncionarioComponent }
    ]
  },
  { path: '**', redirectTo: 'menu' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
