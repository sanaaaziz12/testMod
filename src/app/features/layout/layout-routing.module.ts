import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { ProductsComponent } from '../components/products/products.component';

const routes: Routes = [
{path: '', pathMatch: 'full', redirectTo: '' },
{path: '', component: LayoutComponent , children: [
  {path: '', component: ProductsComponent},
  // {path: 'header', component: HeaderComponent},
  // {path: 'footer', component: FooterComponent}
]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LayoutRoutingModule { }
