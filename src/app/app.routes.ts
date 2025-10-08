import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { ProdutoComponent } from './produtos/produtos';  // novo import
import { ProdutoDetalheComponent } from './produto-detalhe/produto-detalhe';
import { Sobre } from './sobre/sobre';


export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
   { path: 'home', component: Home },
   { path: 'produtos', component: produtos },  // nova rota
   { path: 'produto-detalhe/:id', component: ProdutoDetalheComponent },
  { path: 'sobre', component: Sobre }


];