import { Injectable } from '@angular/core';

export interface Funcionario {
  id: number;
  nomeCompleto: string;
  salario: number;
  cargo: string;
  numeroDependentes: number;
  opcaoVT: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class FuncionarioService {
  private funcionarios: Funcionario[] = [];
  private contadorId = 1;

  constructor() {}

  listarFuncionarios(): Funcionario[] {
    return this.funcionarios;
  }

  adicionarFuncionario(funcionarioData: Omit<Funcionario, 'id'>): void {
    const novoFuncionario: Funcionario = {
      id: this.contadorId++,
      ...funcionarioData
    };
    this.funcionarios.push(novoFuncionario);
    console.log('Funcionário adicionado:', novoFuncionario);
  }

  getFuncionarios(): Funcionario[] {
    return this.funcionarios;
  }
  
  buscarFuncionarioPorId(id: number): Funcionario | undefined {
    return this.funcionarios.find(f => f.id === id);
  }

  atualizarFuncionario(id: number, dadosAtualizados: Omit<Funcionario, 'id'>): void {
    const index = this.funcionarios.findIndex(f => f.id === id);
    if (index !== -1) {
      this.funcionarios[index] = { id, ...dadosAtualizados };
      console.log('Funcionário atualizado:', this.funcionarios[index]);
    }
  }
}
