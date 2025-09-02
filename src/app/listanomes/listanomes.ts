import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listanomes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './listanomes.html',
  styleUrl: './listanomes.css',
})
export class Listanomes {
  //nome que será digitado no input
  novoNome: string = '';
  //lista de nomes
  listaNomes: string[] = [];

  //função de adicionar nomes a lista
  adicionarNome() {
    //verificar se o nome  não esta vazio
    if (this.novoNome.trim()) {
      //adiciona o nome na lista
      this.listaNomes.push(this.novoNome);
      this.novoNome = '';
    }
  }
  removerNome(index: number) {
    this.listaNomes.splice(index, 1);
  }
}
