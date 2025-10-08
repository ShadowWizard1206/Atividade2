import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-produto-detalhe',
  templateUrl: './produto-detalhe.html',
  styleUrls: ['./produto-detalhe.css'],
})
export class ProdutoDetalheComponent implements OnInit {
  produto: any;

  produtos = [
    { id: 1, nome: 'Produto 1', preco: 10.0, descricao: 'Descrição do produto 1', emEstoque: true },
    { id: 2, nome: 'Produto 2', preco: 20.0, descricao: 'Descrição do produto 2', emEstoque: false },

  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.produtos.find(p => p.id === id);
  }

  comprar(produto: any) {
    if (produto.emEstoque) {

      alert(`Você comprou o produto: ${produto.nome}`);

    }
  }
}
