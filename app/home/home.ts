import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  noticia: string[][] = [
    ['GAroti morre', 'gabriel','10/02/23','casrto morree em mar'],
    ['titulo2', 'Autor2','Data de publicação2','Conteúdo2'],
    ['titulo3', 'Autor3','Data de publicação3','Conteúdo3']
  ];

  curtidas: number[] = [0, 0, 0];

  // Método para incrementar curtidas
  incrementar(index: number): void {
    this.curtidas[index]++;
  }

  // ---------

  
  comentario0: string[] = [];
  comentario1: string[] = [];
  comentario2: string[] = [];

  adicionarItem(index2: number, event: any): void {
     if (index2 == 0){
        this.comentario0.push(event.target.value);
        event.target.value = '';
    }

    if (index2 == 1){
        this.comentario1.push(event.target.value);
        event.target.value = '';
    } 

    if (index2 == 3) {
        this.comentario2.push(event.target.value);
        event.target.value = '';
    }
  }
 
  //---------------------------

  // Array de arrays para armazenar os comentários de cada notícia
  // comentarios: string[][] = [[], [], []];

  // Método para adicionar um comentário
  // adicionarComentario(index: number, event: any): void {
  //   const comentario = event.target.value;
  //   if (comentario.trim()) {
  //     this.comentarios[index].push(comentario);
  //     event.target.value = ''; // Limpa o campo de entrada
  //   }
  // }
}





