import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FuncionarioService, Funcionario } from '../../services/funcionario.service';

@Component({
  selector: 'app-atualizar-funcionario',
  templateUrl: './atualizar-funcionario.component.html',
  styleUrls: ['./atualizar-funcionario.component.css']
})
export class AtualizarFuncionarioComponent implements OnInit {
  formAtualizar = new FormGroup({
    nomeCompleto: new FormControl('', [Validators.required, Validators.minLength(10)]),
    salario: new FormControl<number | null>(null, [Validators.required, Validators.min(1518)]),
    cargo: new FormControl('', Validators.required),
    numeroDependentes: new FormControl<number | null>(null, [Validators.required, Validators.min(0), Validators.max(4)]),
    opcaoVT: new FormControl<boolean | null>(null, Validators.required)
  });

  funcionarioId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private funcionarioService: FuncionarioService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.funcionarioId = +params['id'];
      const funcionario = this.funcionarioService.buscarFuncionarioPorId(this.funcionarioId);
      if (!funcionario) {
        alert('Funcionário não encontrado.');
        this.router.navigate(['/menu/listafuncionarios']);
        return;
      }
      this.formAtualizar.patchValue({
        nomeCompleto: funcionario.nomeCompleto,
        salario: funcionario.salario,
        cargo: funcionario.cargo,
        numeroDependentes: funcionario.numeroDependentes,
        opcaoVT: funcionario.opcaoVT
      });
    });
  }

  enviar() {
    this.formAtualizar.markAllAsTouched();
    if (this.formAtualizar.valid) {
      const dados = this.formAtualizar.value as unknown as Omit<Funcionario, 'id'>;
      this.funcionarioService.atualizarFuncionario(this.funcionarioId, dados);
      alert('Funcionário atualizado com sucesso!');
      this.router.navigate(['/menu/listafuncionarios']);
    } else {
      alert('Formulário inválido.');
    }
  }
}
