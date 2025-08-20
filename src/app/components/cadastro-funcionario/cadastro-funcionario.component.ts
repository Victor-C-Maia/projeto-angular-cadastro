import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FuncionarioService } from '../../services/funcionario.service';

@Component({
  selector: 'app-cadastro-funcionario',
  templateUrl: './cadastro-funcionario.component.html',
  styleUrls: ['./cadastro-funcionario.component.css']
})
export class CadastroFuncionario implements OnInit {
  formularioCadastro = new FormGroup({
    nomeCompleto: new FormControl('', [Validators.required, Validators.minLength(10)]),
    salario: new FormControl<number | null>(null, [Validators.required, Validators.min(1518)]),
    cargo: new FormControl('', [Validators.required]),
    numeroDependentes: new FormControl<number | null>(null, [Validators.required, Validators.min(0), Validators.max(4)]),
    opcaoVT: new FormControl<boolean | null>(null, [Validators.required])
  });

  constructor(
    private funcionarioService: FuncionarioService,
    private router: Router
  ) {}

  ngOnInit() {}

  enviarCadastro() {
    this.formularioCadastro.markAllAsTouched();

    if (this.formularioCadastro.valid) {
      const payload = this.formularioCadastro.value as unknown as Omit<
        ReturnType<FuncionarioService['listarFuncionarios']>[number],
        'id'
      >;

      this.funcionarioService.adicionarFuncionario(payload);
      alert('Funcionário cadastrado com sucesso!');
      this.router.navigate(['/menu/listafuncionarios']);
    } else {
      alert('Formulário inválido! Por favor, corrija os erros.');
    }
  }

  get nomeCompleto() { return this.formularioCadastro.get('nomeCompleto'); }
  get salario() { return this.formularioCadastro.get('salario'); }
  get numeroDependentes() { return this.formularioCadastro.get('numeroDependentes'); }
}
