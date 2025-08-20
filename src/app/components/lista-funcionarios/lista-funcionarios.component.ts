import { Component, OnInit } from '@angular/core';
import { FuncionarioService, Funcionario } from '../../services/funcionario.service';

@Component({
  selector: 'app-listafuncionarios',
  templateUrl: './lista-funcionarios.component.html'
})
export class ListaFuncionariosComponent implements OnInit {
  funcionarios: Funcionario[] = [];
  
  // 👉 define as colunas que você quer exibir no HTML
  displayedColumns: string[] = ['id', 'nomeCompleto', 'cargo', 'salario', 'numeroDependentes', 'opcaoVT'];

  constructor(private funcionarioService: FuncionarioService) {}

  ngOnInit(): void {
    this.funcionarios = this.funcionarioService.getFuncionarios();
  }
}
